@echo off
REM PGTalk - Quick Start Script for Windows
REM Starts both backend and frontend services

echo.
echo ====================================
echo   PGTalk - Development Environment
echo ====================================
echo.

REM Check if Python is installed
python --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Python not found. Please install Python 3.8+
    exit /b 1
)

REM Check if Node is installed
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js not found. Please install Node.js 16+
    exit /b 1
)

REM Setup Backend
echo [1/4] Setting up Backend...
cd backend

if not exist "venv" (
    echo Creating virtual environment...
    python -m venv venv
)

call venv\Scripts\activate.bat

echo Installing Python dependencies...
pip install -q -r requirements.txt
if errorlevel 1 (
    echo [ERROR] Failed to install dependencies
    exit /b 1
)

echo [OK] Backend setup complete
echo.

REM Start Backend
echo [2/4] Starting Backend Server (port 8000)...
start "PGTalk Backend" python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
echo [OK] Backend started
echo.

REM Setup Frontend
cd ..\frontend
echo [3/4] Setting up Frontend...

if not exist "node_modules" (
    echo Installing npm dependencies...
    call npm install
)

echo [OK] Frontend setup complete
echo.

REM Start Frontend
echo [4/4] Starting Frontend Dev Server (port 4028)...
start "PGTalk Frontend" npm run dev
echo [OK] Frontend started
echo.

REM Display URLs
echo ========================================
echo   SUCCESS - All services running!
echo ========================================
echo.
echo Frontend:  http://localhost:4028
echo Backend:   http://localhost:8000
echo API Docs:  http://localhost:8000/docs
echo.
echo Note: Services are running in separate windows.
echo Close the windows or press Ctrl+C to stop.
echo.
pause
