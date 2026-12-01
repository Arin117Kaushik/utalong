@echo off
rem One-time setup on Windows. Safe to run again: it only fetches what is missing.
cd /d "%~dp0"
python -c "import sys; sys.exit(sys.version_info < (3, 10))" >nul 2>&1
if errorlevel 1 (
  echo Python 3.10 or newer is needed. Get it from https://www.python.org/downloads/
  echo Tick "Add python.exe to PATH" while installing, then run this file again.
  pause
  exit /b 1
)
echo [1/3] Installing what Utalong needs...
python -m pip install -q -r requirements.txt || (pause & exit /b 1)
echo [2/3] Starting the player...
powershell -NoProfile -ExecutionPolicy Bypass -File install.ps1 || (pause & exit /b 1)
echo [3/3] Fetching the songs. The browser opens in a minute or two, the rest keeps arriving.
python build.py setup
pause
