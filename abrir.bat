@echo off
cd /d "%~dp0"
echo Iniciando Miel La Promesa en http://127.0.0.1:8095/ ...
start "" http://127.0.0.1:8095/
python serve.py
pause
