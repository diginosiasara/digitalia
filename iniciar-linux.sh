#!/usr/bin/env bash
# DIGITALIA en Linux: arranca el servidor y abre una ventana de aplicación (Chrome/Chromium/Edge) o el navegador.
cd "$(dirname "$0")" || exit 1
if ! command -v python3 >/dev/null 2>&1; then echo "Necesitas Python 3:  sudo apt install python3"; exit 1; fi
exec python3 servidor.py --app "$@"
