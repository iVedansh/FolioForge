@echo off
cd /d "%~dp0server\native-character"
set "ORIGINAL=%USERPROFILE%\Downloads\20_portfolio_source_downloader\portfolio_source_downloader\downloaded_portfolios\16_portfolio-website"
if not exist "%ORIGINAL%\node_modules\.bin\vite.cmd" (echo Original dependencies not found. & exit /b 1)
if not exist node_modules mklink /J node_modules "%ORIGINAL%\node_modules"
if /i "%~1"=="production" (
 call node_modules\.bin\vite.cmd preview --host 127.0.0.1 --port 3016 --strictPort
 exit /b
)
call node_modules\.bin\vite.cmd --host 127.0.0.1 --port 3016 --strictPort
