#!/usr/bin/env python3
"""Servidor local de DIGITALIA (sin dependencias). Sirve esta carpeta y muestra la URL para abrirla también desde el móvil."""
import argparse, http.server, socketserver, socket, os, sys, subprocess, shutil, webbrowser, platform

RAIZ = os.path.dirname(os.path.abspath(__file__))

class Manejador(http.server.SimpleHTTPRequestHandler):
    extensions_map = {**http.server.SimpleHTTPRequestHandler.extensions_map, ".webmanifest": "application/manifest+json", ".js": "text/javascript", ".json": "application/json"}
    def __init__(self, *a, **k): super().__init__(*a, directory=RAIZ, **k)
    def end_headers(self):
        if self.path.split("?")[0].endswith(("sw.js", ".webmanifest", "index.html", "/")):
            self.send_header("Cache-Control", "no-cache")
        super().end_headers()
    def log_message(self, f, *a): pass

def ip_lan():
    try:
        s = socket.socket(socket.AF_INET, socket.SOCK_DGRAM); s.connect(("10.255.255.255", 1)); ip = s.getsockname()[0]; s.close(); return ip
    except Exception: return None

def puerto_libre(p):
    for q in range(p, p + 30):
        with socket.socket() as s:
            if s.connect_ex(("127.0.0.1", q)) != 0: return q
    return p

def navegador_app():
    so = platform.system()
    cand = []
    if so == "Windows":
        for b in (os.environ.get("ProgramFiles(x86)"), os.environ.get("ProgramFiles"), os.environ.get("LocalAppData")):
            if b: cand += [os.path.join(b, r) for r in (r"Microsoft\Edge\Application\msedge.exe", r"Google\Chrome\Application\chrome.exe")]
    elif so == "Darwin":
        cand = ["/Applications/Google Chrome.app/Contents/MacOS/Google Chrome", "/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge", "/Applications/Chromium.app/Contents/MacOS/Chromium", "/Applications/Brave Browser.app/Contents/MacOS/Brave Browser"]
    else:
        cand = [shutil.which(n) for n in ("google-chrome", "google-chrome-stable", "chromium", "chromium-browser", "microsoft-edge", "brave-browser")]
    return next((c for c in cand if c and os.path.exists(c)), None)

def main():
    ap = argparse.ArgumentParser(description="Servidor local DIGITALIA")
    ap.add_argument("--puerto", type=int, default=8080)
    ap.add_argument("--app", action="store_true", help="abrir en ventana de aplicación (Edge/Chrome/Chromium)")
    ap.add_argument("--sin-navegador", action="store_true", help="solo arrancar el servidor")
    a = ap.parse_args()
    p = puerto_libre(a.puerto)
    socketserver.ThreadingTCPServer.allow_reuse_address = True
    with socketserver.ThreadingTCPServer(("0.0.0.0", p), Manejador) as srv:
        local = f"http://localhost:{p}/"; lan = ip_lan()
        print("\n  DIGITALIA · servidor en marcha\n  ─────────────────────────────")
        print(f"  En este equipo : {local}")
        if lan: print(f"  Desde el móvil : http://{lan}:{p}/   (mismo Wi-Fi)")
        print("  Para parar: Ctrl + C\n")
        if not a.sin_navegador:
            nav = navegador_app() if a.app else None
            try:
                if nav: subprocess.Popen([nav, f"--app={local}", "--window-size=1280,860"])
                else: webbrowser.open(local)
            except Exception: webbrowser.open(local)
        try: srv.serve_forever()
        except KeyboardInterrupt: print("\n  Servidor detenido.")

if __name__ == "__main__": main()
