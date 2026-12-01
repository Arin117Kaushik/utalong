@echo off
cd /d "%~dp0"
rem must be "localhost": YouTube refuses official music on a 127.0.0.1 page
start "" pythonw serve.py
start "" http://localhost:8585
