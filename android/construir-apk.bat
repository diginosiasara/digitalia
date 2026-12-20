@echo off
chcp 65001 >nul
cd /d "%~dp0"
echo Requisitos: Node.js 18+, JDK 17 y Android SDK (Android Studio). Define ANDROID_HOME si hace falta.
call npm install || goto :err
call node preparar-www.js || goto :err
if not exist android ( call npx cap add android || goto :err )
call npx cap sync android || goto :err
cd android && call gradlew.bat assembleDebug || goto :err
echo.
echo APK listo: android\android\app\build\outputs\apk\debug\app-debug.apk
goto :eof
:err
echo Hubo un error. Revisa los requisitos en LEEME-APK.md
