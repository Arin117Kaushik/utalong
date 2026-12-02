#!/usr/bin/env bash
# Starts the player and opens it. Needs setup.sh to have run once.
cd "$(dirname "$0")" || exit 1
if [ ! -x .app/bin/python ]; then
  echo "Run this first: bash setup.sh"
  exit 1
fi
# must be "localhost": YouTube refuses official music on a 127.0.0.1 page
(nohup .app/bin/python serve.py >/dev/null 2>&1 &)
sleep 1
url=http://localhost:8585
if command -v open >/dev/null 2>&1; then open "$url"; elif command -v xdg-open >/dev/null 2>&1; then xdg-open "$url"; else echo "Open $url in your browser."; fi
