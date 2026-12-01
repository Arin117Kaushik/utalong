"""Serves the player on http://localhost:8585. Runs silently with pythonw at Windows login (see install.ps1)."""
import os, sys
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

PORT = int(os.environ.get("UTALONG_PORT", 8585))

class Handler(SimpleHTTPRequestHandler):
    def send_head(self):
        host = (self.headers.get("Host") or "").split(":")[0]
        root = Path(self.directory).resolve()
        target = Path(self.translate_path(self.path)).resolve()  # ".." already collapsed
        # only this computer, and only the player: not config.json or the git folder
        allowed = target in (root, root / "index.html") or root / "data" in target.parents
        if host not in ("localhost", "127.0.0.1") or not allowed:
            self.send_error(404)
            return None
        return super().send_head()

    def end_headers(self):
        self.send_header("Cache-Control", "no-cache")  # a refresh always shows the newest songs
        super().end_headers()

    def list_directory(self, path):
        self.send_error(404)

    def log_message(self, *a):  # pythonw has no console to write to
        pass

if __name__ == "__main__":
    try:
        server = ThreadingHTTPServer(("127.0.0.1", PORT), partial(Handler, directory=str(Path(__file__).parent)))
    except OSError:
        sys.exit(0)  # already running
    server.serve_forever()
