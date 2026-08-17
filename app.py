from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from pathlib import Path
import os
import socket
import threading
import webbrowser

BASE_DIR = Path(__file__).resolve().parent
HOST = "0.0.0.0"
PORT = 5000

def local_ip():
    s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM)
    try:
        s.connect(("8.8.8.8", 80))
        return s.getsockname()[0]
    except OSError:
        return "IP-DO-COMPUTADOR"
    finally:
        s.close()

if __name__ == "__main__":
    os.chdir(BASE_DIR)
    server = ThreadingHTTPServer((HOST, PORT), SimpleHTTPRequestHandler)

    desktop = f"http://127.0.0.1:{PORT}"
    mobile = f"http://{local_ip()}:{PORT}"

    print("=" * 56)
    print("              MA7 — PWA ANDROID / iOS")
    print("=" * 56)
    print("Teste no computador:", desktop)
    print("Teste no celular (mesma rede):", mobile)
    print()
    print("Para instalação real em Android/iOS, publique esta")
    print("mesma pasta em uma hospedagem HTTPS.")
    print("CTRL+C encerra o servidor.")
    print("=" * 56)

    threading.Timer(0.8, lambda: webbrowser.open(desktop)).start()

    try:
        server.serve_forever()
    except KeyboardInterrupt:
        print("\nMA7 encerrado.")
    finally:
        server.server_close()
