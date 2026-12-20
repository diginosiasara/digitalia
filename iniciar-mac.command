#!/usr/bin/env bash
# DIGITALIA en macOS (Apple): doble clic. Si no se ejecuta: chmod +x iniciar-mac.command
cd "$(dirname "$0")" || exit 1
if ! command -v python3 >/dev/null 2>&1; then echo "Instala Python 3 (xcode-select --install o python.org)"; read -r -p "Pulsa Intro..."; exit 1; fi
exec python3 servidor.py --app "$@"
