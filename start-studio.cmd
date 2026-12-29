@echo off
cd /d "%~dp0"
if not exist "node_modules\next\dist\compiled\commander\index.js" (call npm install & if errorlevel 1 exit /b 1)
set "FF_LOCAL_RUNTIME=0"
set "FF_ALLOW_LOCAL_PREVIEWS=1"
if /i "%~1"=="on-demand" set "FF_LOCAL_RUNTIME=1"
if /i not "%~1"=="on-demand" (
 start "FolioForge Character" cmd /k "start-character.cmd %~1"
 start "FolioForge Globe" cmd /k "start-globe.cmd %~1"
 start "FolioForge Keyboard" cmd /k "start-keyboard.cmd %~1"
 start "FolioForge Network" cmd /k "start-network.cmd %~1"
 start "FolioForge Preview Preparation" cmd /c "node scripts\prepare-previews.mjs"
)
if /i "%~1"=="production" (
 call npm run start -- --port 3000
 exit /b
)
call npm run dev -- --port 3000
