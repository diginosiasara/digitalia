#!/data/data/com.termux/files/usr/bin/bash
# DIGITALIA en Android sin APK: servidor local con Termux (https://f-droid.org/packages/com.termux/)
cd "$(dirname "$0")" || exit 1
command -v python3 >/dev/null 2>&1 || pkg install -y python
echo "Abriendo http://localhost:8080 ... Despues, en Chrome: menu ⋮ > Añadir a pantalla de inicio."
(sleep 2; command -v termux-open-url >/dev/null && termux-open-url "http://localhost:8080/") &
exec python3 servidor.py --sin-navegador
