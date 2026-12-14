# Windows PowerShell 5.1; no administrator privileges or installed runtime required.
$ErrorActionPreference = 'Stop'
$incoming = @($args)
$listener = $null
try {
    $root = [IO.Path]::GetFullPath((Join-Path $PSScriptRoot '..\docs'))
    $index = Join-Path $root 'index.html'
    if (!(Test-Path -LiteralPath $index -PathType Leaf)) { throw 'Image Studio files are missing. Extract the complete repository.' }
    if (!$incoming.Count) { Start-Process -FilePath $index; return }
    $files = @(); $total = 0L
    foreach ($name in $incoming) {
        if ($files.Count -ge 20) { throw 'Drop at most 20 images at a time.' }
        $file = Get-Item -LiteralPath $name -ErrorAction Stop
        if ($file.PSIsContainer -or $file.Name -notmatch '\.(png|jpe?g|webp|gif|bmp|avif|svg|heic|heif|tiff?|cr2|cr3|nef|nrw|arw|raf|orf|rw2|pef|dng)$') { throw "Unsupported image: $($file.Name)" }
        if ($file.Length -gt 150MB) { throw "Image exceeds 150 MB: $($file.Name)" }
        $total += $file.Length
        if ($total -gt 512MB) { throw 'Drop no more than 512 MB of images at a time.' }
        $files += $file
    }
    $rng = [Security.Cryptography.RandomNumberGenerator]::Create()
    $bytes = New-Object byte[] 32; $rng.GetBytes($bytes); $rng.Dispose()
    $token = [BitConverter]::ToString($bytes).Replace('-', '').ToLowerInvariant()
    $static = @{ '/index.html' = $index; '/' = $index }
    # Exact allowlist; never resolve a URL to a filesystem path.
    Get-ChildItem -LiteralPath (Join-Path $root 'assets') -File -Recurse | ForEach-Object {
        $key = '/' + $_.FullName.Substring($root.Length + 1).Replace('\','/')
        $static[$key] = $_.FullName
    }
    $static['/manifest.webmanifest'] = Join-Path $root 'manifest.webmanifest'
    $mime = @{ '.html'='text/html; charset=utf-8'; '.js'='text/javascript; charset=utf-8'; '.css'='text/css; charset=utf-8'; '.png'='image/png'; '.webmanifest'='application/manifest+json'; '.ico'='image/x-icon' }
    function Send-Response($stream, [int]$status, [string]$type, [byte[]]$body, [string]$path = '') {
        $length = if ($path) { (Get-Item -LiteralPath $path).Length } else { $body.Length }
        $head = "HTTP/1.1 $status Response`r`nContent-Type: $type`r`nContent-Length: $length`r`nConnection: close`r`nCache-Control: no-store`r`nX-Content-Type-Options: nosniff`r`nReferrer-Policy: no-referrer`r`nCross-Origin-Resource-Policy: same-origin`r`n`r`n"
        $h = [Text.Encoding]::ASCII.GetBytes($head); $stream.Write($h,0,$h.Length)
        if ($path) { $inputFile = [IO.File]::OpenRead($path); try { $inputFile.CopyTo($stream) } finally { $inputFile.Dispose() } }
        elseif ($body.Length) { $stream.Write($body,0,$body.Length) }
    }
    $listener = [Net.Sockets.TcpListener]::new([Net.IPAddress]::Loopback,0)
    $listener.Start()
    $port = ([Net.IPEndPoint]$listener.LocalEndpoint).Port
    $authority = "127.0.0.1:$port"; $origin = "http://$authority"
    Start-Process "$origin/index.html#local-launch=$token"
    $deadline = [DateTime]::UtcNow.AddMinutes(5); $absolute = [DateTime]::UtcNow.AddMinutes(15); $done = $false
    $empty = [byte[]]@()
    while ([DateTime]::UtcNow -lt $deadline -and [DateTime]::UtcNow -lt $absolute) {
        if (!$listener.Pending()) { Start-Sleep -Milliseconds 80; continue }
        $client = $listener.AcceptTcpClient()
        try {
            $client.ReceiveTimeout = 3000; $client.SendTimeout = 30000
            $stream = $client.GetStream()
            # Bound request header size and time; only GET is implemented.
            $buffer = New-Object 'System.Collections.Generic.List[byte]'
            $readUntil = [DateTime]::UtcNow.AddSeconds(5)
            while ($buffer.Count -lt 16384 -and [DateTime]::UtcNow -lt $readUntil) {
                $b = $stream.ReadByte(); if ($b -lt 0) { break }; $buffer.Add([byte]$b)
                $n = $buffer.Count
                if ($n -ge 4 -and $buffer[$n-4] -eq 13 -and $buffer[$n-3] -eq 10 -and $buffer[$n-2] -eq 13 -and $buffer[$n-1] -eq 10) { break }
            }
            $request = [Text.Encoding]::ASCII.GetString($buffer.ToArray())
            if (!$request.EndsWith("`r`n`r`n")) { continue }
            $lines = $request -split "`r`n"
            if ($lines[0] -notmatch '^GET (/[A-Za-z0-9_./-]*) HTTP/1\.[01]$') { Send-Response $stream 400 'text/plain' $empty; continue }
            $route = $Matches[1]; $headers = @{}
            foreach ($line in $lines | Select-Object -Skip 1) {
                if ($line -match '^([^:]+):\s*(.*)$') { $headers[$Matches[1]] = $Matches[2].Trim() }
            }
            if ($headers['Host'] -cne $authority -or ($headers['Origin'] -and $headers['Origin'] -cne $origin) -or $headers['Sec-Fetch-Site'] -eq 'cross-site') { Send-Response $stream 403 'text/plain' $empty; continue }
            if ($route.StartsWith('/__launch/')) {
                if ($done -or $headers['X-Image-Studio-Token'] -cne $token) { Send-Response $stream 403 'text/plain' $empty; continue }
                if ($route -eq '/__launch/files') {
                    $items = @(); for ($i=0; $i -lt $files.Count; $i++) { $items += @{ id=$i; name=$files[$i].Name; modified=([DateTimeOffset]$files[$i].LastWriteTimeUtc).ToUnixTimeMilliseconds() } }
                    $json = ConvertTo-Json -InputObject $items -Compress
                    Send-Response $stream 200 'application/json; charset=utf-8' ([Text.Encoding]::UTF8.GetBytes($json))
                } elseif ($route -match '^/__launch/file/([0-9]{1,2})$' -and [int]$Matches[1] -lt $files.Count) {
                    $selected = $files[[int]$Matches[1]]
                    Send-Response $stream 200 'application/octet-stream' $empty $selected.FullName
                } elseif ($route -eq '/__launch/done') {
                    Send-Response $stream 200 'text/plain' $empty; $done = $true; $deadline = [DateTime]::UtcNow.AddSeconds(20)
                } else { Send-Response $stream 404 'text/plain' $empty }
                if (!$done) { $deadline = [DateTime]::UtcNow.AddMinutes(5) }
            } elseif ($static.ContainsKey($route)) {
                $path = $static[$route]; $type = $mime[[IO.Path]::GetExtension($path)]
                if (!$type) { $type = 'application/octet-stream' }
                Send-Response $stream 200 $type $empty $path
            } else { Send-Response $stream 404 'text/plain' $empty }
        } catch { # A cancelled browser connection must not kill the remaining transfers.
        } finally { $client.Dispose() }
    }
} catch {
    Add-Type -AssemblyName System.Windows.Forms
    [void][Windows.Forms.MessageBox]::Show($_.Exception.Message, 'Image Studio')
} finally { if ($listener) { $listener.Stop() } }
