@echo off
rem One-time setup on Windows. Safe to run again: it only fetches what is missing.
cd /d "%~dp0"
rem cutlet needs mojimoji, which has no wheel for Python 3.13+ yet, so use 3.10 to 3.12.
set PY=
for %%v in (3.12 3.11 3.10) do if not defined PY (py -%%v -c "import sys" >nul 2>&1 && set PY=py -%%v)
if not defined PY (
  python -c "import sys; sys.exit(not ((3,10) <= sys.version_info[:2] <= (3,12)))" >nul 2>&1 && set PY=python
)
if not defined PY (
  echo Utalong needs Python 3.10 to 3.12. Python 3.13 and newer are too new for one of its parts.
  echo Get Python 3.12 from https://www.python.org/downloads/release/python-31210/
  echo Tick "Add python.exe to PATH" while installing, then run this file again.
  pause
  exit /b 1
)
echo [1/3] Installing what Utalong needs...
if not exist .app\Scripts\python.exe %PY% -m venv .app || (pause & exit /b 1)
.app\Scripts\python -m pip install -q -r requirements.txt || (pause & exit /b 1)
echo [2/3] Starting the player...
powershell -NoProfile -ExecutionPolicy Bypass -File install.ps1 || (pause & exit /b 1)
echo [3/3] Fetching the songs. The browser opens in a minute or two, the rest keeps arriving.
.app\Scripts\python build.py setup
pause
