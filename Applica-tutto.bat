@echo off
cd /d "%~dp0"
python applica-lodi.py
python applica-oman.py
python applica-granada.py
echo Fatto: ora commit e push
pause
