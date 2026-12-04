@echo off
setlocal
cd /d "%~dp0..\frontend"
call npm.cmd install
if errorlevel 1 exit /b %errorlevel%
cd /d "%~dp0..\backend"
python -m venv .venv
call .venv\Scripts\python.exe -m pip install -e ".[dev]"
if errorlevel 1 exit /b %errorlevel%
echo Setup complete. See README.md for startup commands.
