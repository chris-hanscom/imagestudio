@echo off
cd /d "%~dp0"
where node >nul 2>&1
if errorlevel 1 (
 echo Node.js is required for automated tests. Install Node.js LTS and try again.
 pause
 exit /b 1
)
node tests\run-regression.cjs
set "RESULT=%ERRORLEVEL%"
if exist tests\regression-report.html start "" "%~dp0tests\regression-report.html"
pause
exit /b %RESULT%
