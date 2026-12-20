@echo off
chcp 65001 >nul
setlocal
cd /d "%~dp0"
title DIGITALIA - servidor
set PUERTO=8080
echo.
echo   DIGITALIA - iniciando como aplicacion de Windows...
echo.
where py >nul 2>nul
if %errorlevel%==0 ( py -3 servidor.py --app --puerto %PUERTO% & goto :fin )
where python >nul 2>nul
if %errorlevel%==0 ( python servidor.py --app --puerto %PUERTO% & goto :fin )
echo   No se encontro Python. Se usa el servidor de PowerShell (solo en este equipo).
powershell -NoProfile -ExecutionPolicy Bypass -File "%~dp0servidor.ps1" -Puerto %PUERTO%
:fin
endlocal
