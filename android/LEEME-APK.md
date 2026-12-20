# Generar el APK de DIGITALIA

La web se empaqueta con **Capacitor** (WebView de Android). Esta carpeta no incluye el APK compilado: se genera en tu equipo.

## Requisitos
- Node.js 18 o superior
- JDK 17
- Android SDK (se instala con Android Studio) y la variable `ANDROID_HOME`

## Pasos
- **Windows:** doble clic en `construir-apk.bat`
- **Linux / macOS:** `bash construir-apk.sh`

El APK de pruebas queda en `android/android/app/build/outputs/apk/debug/app-debug.apk`. Cópialo al móvil e instálalo (permite «instalar apps desconocidas»).
Para publicar en Google Play necesitas firmar un APK/AAB de release (Android Studio > Build > Generate Signed Bundle).

## Notas
- Las tipografías se cargan de Google Fonts; sin conexión se usan fuentes del sistema.
- La IA evaluadora necesita una clave de Anthropic (se introduce en el simulacro) y conexión. Sin ella se usa la valoración local.
- Alternativa sin compilar: abre la web desde el móvil y usa «Añadir a pantalla de inicio» (ver README principal).
