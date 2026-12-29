@echo off
cd /d "%~dp0"
call npm run build || exit /b 1
cd server\native-character
call npm run build || exit /b 1
cd ..\native-globe
call npm run build || exit /b 1
cd ..\native-keyboard
call pnpm build || exit /b 1
cd ..\native-network
call npm run build || exit /b 1
