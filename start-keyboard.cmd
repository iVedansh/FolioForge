@echo off
cd /d "%~dp0server\native-keyboard"
rem Do not share a pnpm node_modules junction between Next applications.
if not exist "node_modules\.bin\next.cmd" (
  call pnpm install --frozen-lockfile --prefer-offline
  if errorlevel 1 exit /b 1
)
if /i "%~1"=="production" (
 call pnpm exec next start --hostname 127.0.0.1 --port 3019
 exit /b
)
call pnpm exec next dev --hostname 127.0.0.1 --port 3019
