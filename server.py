#!/usr/bin/env python3
import http.server
import socketserver
import os

os.chdir('/workspaces/site-')

PORT = 8000

Handler = http.server.SimpleHTTPRequestHandler

with socketserver.TCPServer(("0.0.0.0", PORT), Handler) as httpd:
    print(f"✅ Server running on http://0.0.0.0:{PORT}")
    print(f"✅ Access via: http://localhost:{PORT}")
    print(f"✅ Serving files from: /workspaces/site-")
    httpd.serve_forever()
