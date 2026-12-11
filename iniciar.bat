@echo off
cd /d "%~dp0"
set "NODE=node"
if exist "%APPDATA%\nvm\v22.1.0\node.exe" set "NODE=%APPDATA%\nvm\v22.1.0\node.exe"

echo.
echo  Sitio de Claudia Manyoma
echo  ------------------------
echo  En este PC:     http://localhost:8080/
echo  En el celular:  http://192.168.20.30:8080/
echo  El celular y este PC deben estar en la misma red Wi-Fi.
echo  Si la IP de la Wi-Fi cambia, usa la direccion Network que aparece abajo.
echo  No cierres esta ventana mientras el cliente este usando el sitio.
echo.

"%NODE%" .\node_modules\vite\bin\vite.js --host 0.0.0.0 --port 8080
