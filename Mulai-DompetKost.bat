@echo off
cd /d "%~dp0"
where py >nul 2>nul
if errorlevel 1 goto usepython
py -3 server.py
goto finished
:usepython
python server.py
:finished
pause
