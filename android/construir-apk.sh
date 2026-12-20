#!/usr/bin/env bash
# Requisitos: Node.js 18+, JDK 17 y Android SDK (Android Studio). Define ANDROID_HOME si hace falta.
set -e
cd "$(dirname "$0")"
npm install
node preparar-www.js
[ -d android ] || npx cap add android
npx cap sync android
(cd android && ./gradlew assembleDebug)
echo "APK listo: android/android/app/build/outputs/apk/debug/app-debug.apk"
