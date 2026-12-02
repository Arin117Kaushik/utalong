#!/usr/bin/env bash
# One-time setup on Mac and Linux. Safe to run again: it only fetches what is missing.
cd "$(dirname "$0")" || exit 1

py=$(command -v python3 || command -v python)
if [ -z "$py" ] || ! "$py" -c "import sys; sys.exit(sys.version_info < (3, 10))"; then
  echo "Python 3.10 or newer is needed. Get it from https://www.python.org/downloads/ and run this again."
  exit 1
fi

echo "[1/3] Installing what Utalong needs..."
[ -x .app/bin/python ] || "$py" -m venv .app || exit 1
.app/bin/python -m pip install -q -r requirements.txt || exit 1

echo "[2/3] Starting the player..."
(nohup .app/bin/python serve.py >/dev/null 2>&1 &)

echo "[3/3] Fetching the songs. The browser opens in a minute or two, the rest keeps arriving."
.app/bin/python build.py setup "$@"
echo "Next time, run: bash start.sh"
