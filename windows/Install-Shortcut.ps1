param([switch]$Remove)
$ErrorActionPreference = 'Stop'
$desktop = [Environment]::GetFolderPath('DesktopDirectory')
$link = Join-Path $desktop 'Image Studio (Local).lnk'
if ($Remove) {
    if (Test-Path -LiteralPath $link) { Remove-Item -LiteralPath $link }
    Write-Host 'Local shortcut removed.'
    exit
}
$launcher = Join-Path $PSScriptRoot 'Launch-ImageStudio.ps1'
if (!(Test-Path -LiteralPath (Join-Path $PSScriptRoot '..\docs\index.html'))) { throw 'Extract the complete repository first.' }
$shell = New-Object -ComObject WScript.Shell
$shortcut = $shell.CreateShortcut($link)
$shortcut.TargetPath = Join-Path $PSHOME 'powershell.exe'
$shortcut.Arguments = '-NoProfile -WindowStyle Hidden -ExecutionPolicy Bypass -File "' + $launcher + '"'
$shortcut.WorkingDirectory = $PSScriptRoot
$shortcut.IconLocation = (Join-Path $PSScriptRoot 'ImageStudio.ico') + ',0'
$shortcut.Description = 'Open the local Image Studio or drop images here to edit them.'
$shortcut.Save()
Write-Host "Created: $link"
