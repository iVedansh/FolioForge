@echo off
cd /d "%~dp0server\native-network"
if not exist "node_modules\.bin\next.cmd" (
 call npm ci --prefer-offline
 if errorlevel 1 exit /b 1
)
if /i "%~1"=="production" (
 node "%~dp0scripts\serve-preview.mjs" "%CD%\out" 3020
 exit /b
)
call npm run dev -- --hostname 127.0.0.1 --port 3020
