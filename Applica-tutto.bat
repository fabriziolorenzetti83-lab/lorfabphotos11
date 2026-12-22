@echo off
cd /d "%~dp0"
for %%f in (applica-*.py) do python %%f
if exist rimuovi-foto-naxos.py python rimuovi-foto-naxos.py
echo Fatto: ora Rigenera con strumento v93, commit e push
pause
