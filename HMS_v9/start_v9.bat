@echo off
TITLE MediTRACK V9 Launcher (Root Injection)
ECHO Starting MediTRACK V9 System...
ECHO ---------------------------------------
ECHO Stopping previous servers...
taskkill /F /IM python.exe >nul 2>&1
ECHO ---------------------------------------

cd /d "%~dp0"

timeout /t 2 /nobreak >nul
start "" "http://localhost:9099/login_v9.html"

ECHO Server running at http://localhost:9099/login_v9.html
python -m http.server 9099 --bind 127.0.0.1

pause
