@echo off
powershell.exe -NoProfile -ExecutionPolicy Bypass -File "%~dp0windows\Install-Shortcut.ps1" -Remove
if errorlevel 1 pause
