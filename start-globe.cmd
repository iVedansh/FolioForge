@echo off
cd /d "%~dp0server\native-globe"
set "ROOT=%USERPROFILE%\Downloads\20_portfolio_source_downloader\portfolio_source_downloader\downloaded_portfolios"
if not exist "node_modules" mklink /J "node_modules" "%ROOT%\02_3d-portfolio\node_modules"
if not exist "node_modules\.bin\next.cmd" (echo Globe dependencies not found. & exit /b 1)
if /i "%~1"=="production" (
 call node_modules\.bin\next.cmd start --hostname 127.0.0.1 --port 3018
 exit /b
)
call node_modules\.bin\next.cmd dev --webpack --hostname 127.0.0.1 --port 3018
