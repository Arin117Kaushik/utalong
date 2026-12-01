@echo off
cd /d "%~dp0"
rem must be "localhost": YouTube refuses official music on a 127.0.0.1 page
start "" http://localhost:8585
python -m http.server 8585 --bind 127.0.0.1
