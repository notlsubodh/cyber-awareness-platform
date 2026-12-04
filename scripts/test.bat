@echo off
setlocal
cd /d "%~dp0..\frontend"
call npm.cmd test
if errorlevel 1 exit /b %errorlevel%
cd /d "%~dp0..\backend"
python -m pytest
if errorlevel 1 exit /b %errorlevel%
