@echo off
cd /d "%~dp0"
echo === npm install ===
call npm.cmd install
if errorlevel 1 (echo npm install failed & pause & exit /b 1)
echo === npm run dev (close this window to stop) ===
call npm.cmd run dev -- --open
pause
