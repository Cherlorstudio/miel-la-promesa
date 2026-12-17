import http.server
import socketserver
import webbrowser
import os

PORT = 8095
os.chdir(os.path.dirname(os.path.abspath(__file__)))

class Handler(http.server.SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

class ThreadingServer(socketserver.ThreadingTCPServer):
    allow_reuse_address = True

with ThreadingServer(("127.0.0.1", PORT), Handler) as httpd:
    url = f"http://127.0.0.1:{PORT}/"
    print(f"AUREA Apiario running at {url}")
    httpd.serve_forever()
