"""Statischer Server für den Schnappschuss: python web.py <ordner> [port]"""
import functools
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer


class Handler(SimpleHTTPRequestHandler):
    protocol_version = "HTTP/1.1"

    def log_message(self, *args):
        pass


class Server(ThreadingHTTPServer):
    request_queue_size = 256  # Seiten laden viele Dateien zugleich; der Standard (5) weist Verbindungen ab


port = int(sys.argv[2]) if len(sys.argv) > 2 else 4190
Server(("127.0.0.1", port), functools.partial(Handler, directory=sys.argv[1])).serve_forever()
