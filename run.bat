@echo off
echo.
echo ============================================
echo   🏛️ Athenas - Numeral Systems Explorer
echo ============================================
echo.
echo Starting local server...
echo.

REM Try different methods to start a local server

REM Method 1: Python 3
python -m http.server 8000 2>nul && (
    echo ✅ Server started with Python 3
    echo.
    echo 🌐 Open your browser and visit:
    echo    http://localhost:8000
    echo.
    echo 📝 Press Ctrl+C to stop the server
    echo.
    goto :end
)

REM Method 2: Python 2
python -m SimpleHTTPServer 8000 2>nul && (
    echo ✅ Server started with Python 2
    echo.
    echo 🌐 Open your browser and visit:
    echo    http://localhost:8000
    echo.
    echo 📝 Press Ctrl+C to stop the server
    echo.
    goto :end
)

REM Method 3: Node.js
npx serve . -l 8000 2>nul && (
    echo ✅ Server started with Node.js
    echo.
    echo 🌐 Open your browser and visit:
    echo    http://localhost:8000
    echo.
    echo 📝 Press Ctrl+C to stop the server
    echo.
    goto :end
)

REM If all methods fail
echo ❌ Could not start server automatically
echo.
echo 💡 Try these alternatives:
echo.
echo 1. Direct File Opening:
echo    - Double-click index.html
echo    - Or drag index.html to your browser
echo.
echo 2. Install Python and try again:
echo    - Download from: https://python.org
echo.
echo 3. Install Node.js and try again:
echo    - Download from: https://nodejs.org
echo.
pause

:end