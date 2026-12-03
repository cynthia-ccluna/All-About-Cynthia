#!/usr/bin/env python3
"""Preview server for the site: like `python3 -m http.server`, but
  - tells the browser never to cache, so a normal refresh shows your latest edits
  - handles each connection on its own thread. A single-threaded server jams
    as soon as Chrome opens a spare connection and leaves it idle, and then
    the page just never loads.
Run from this folder:  python3 serve.py   (then open http://localhost:8000)"""
import http.server

class NoCache(http.server.SimpleHTTPRequestHandler):
    timeout = 30  # drop connections that never send a request

    def end_headers(self):
        self.send_header('Cache-Control', 'no-store')
        super().end_headers()

http.server.ThreadingHTTPServer.allow_reuse_address = True
http.server.ThreadingHTTPServer.daemon_threads = True
with http.server.ThreadingHTTPServer(('127.0.0.1', 8000), NoCache) as httpd:
    print('Serving on http://localhost:8000  (Ctrl+C to stop)', flush=True)
    httpd.serve_forever()
