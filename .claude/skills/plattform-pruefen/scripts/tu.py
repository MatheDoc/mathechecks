"""python tu.py <port> '<json>'  – einen Schritt im Browser ausführen"""
import sys, urllib.request
sys.stdout.reconfigure(encoding="utf-8")
r = urllib.request.Request(f"http://127.0.0.1:{sys.argv[1]}/", data=sys.argv[2].encode("utf-8"))
print(urllib.request.urlopen(r, timeout=90).read().decode("utf-8"))
