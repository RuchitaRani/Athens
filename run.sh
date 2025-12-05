#!/bin/bash

echo ""
echo "============================================"
echo "  🏛️ Athenas - Numeral Systems Explorer"
echo "============================================"
echo ""
echo "Starting local server..."
echo ""

# Try different methods to start a local server

# Method 1: Python 3
if command -v python3 &> /dev/null; then
    echo "✅ Starting server with Python 3..."
    echo ""
    echo "🌐 Open your browser and visit:"
    echo "   http://localhost:8000"
    echo ""
    echo "📝 Press Ctrl+C to stop the server"
    echo ""
    python3 -m http.server 8000
    exit 0
fi

# Method 2: Python 2
if command -v python &> /dev/null; then
    echo "✅ Starting server with Python 2..."
    echo ""
    echo "🌐 Open your browser and visit:"
    echo "   http://localhost:8000"
    echo ""
    echo "📝 Press Ctrl+C to stop the server"
    echo ""
    python -m SimpleHTTPServer 8000
    exit 0
fi

# Method 3: Node.js
if command -v npx &> /dev/null; then
    echo "✅ Starting server with Node.js..."
    echo ""
    echo "🌐 Open your browser and visit:"
    echo "   http://localhost:8000"
    echo ""
    echo "📝 Press Ctrl+C to stop the server"
    echo ""
    npx serve . -l 8000
    exit 0
fi

# Method 4: PHP (if available)
if command -v php &> /dev/null; then
    echo "✅ Starting server with PHP..."
    echo ""
    echo "🌐 Open your browser and visit:"
    echo "   http://localhost:8000"
    echo ""
    echo "📝 Press Ctrl+C to stop the server"
    echo ""
    php -S localhost:8000
    exit 0
fi

# If all methods fail
echo "❌ Could not start server automatically"
echo ""
echo "💡 Try these alternatives:"
echo ""
echo "1. Direct File Opening:"
echo "   - Open index.html in your browser"
echo "   - Or use: open index.html (macOS) | xdg-open index.html (Linux)"
echo ""
echo "2. Install Python and try again:"
echo "   - macOS: brew install python3"
echo "   - Ubuntu/Debian: sudo apt-get install python3"
echo ""
echo "3. Install Node.js and try again:"
echo "   - Download from: https://nodejs.org"
echo ""

# Try to open the file directly
if command -v open &> /dev/null; then
    echo "🚀 Attempting to open index.html directly..."
    open index.html
elif command -v xdg-open &> /dev/null; then
    echo "🚀 Attempting to open index.html directly..."
    xdg-open index.html
fi