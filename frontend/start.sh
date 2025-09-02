#!/bin/bash

echo "🚀 Starting React Frontend for Product Management System..."
echo "=========================================================="

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Error: Node.js is not installed. Please install Node.js 16 or higher."
    echo "   Visit: https://nodejs.org/"
    exit 1
fi

# Check Node.js version
NODE_VERSION=$(node -v | cut -d'v' -f2 | cut -d'.' -f1)
if [ "$NODE_VERSION" -lt 16 ]; then
    echo "❌ Error: Node.js 16 or higher is required. Current version: $(node -v)"
    echo "   Please update Node.js from: https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js version: $(node -v)"

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ Error: npm is not installed. Please install npm."
    exit 1
fi

echo "✅ npm version: $(npm -v)"
echo ""

# Check if dependencies are installed
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
    
    if [ $? -ne 0 ]; then
        echo "❌ Failed to install dependencies. Please check the error above."
        exit 1
    fi
    
    echo "✅ Dependencies installed successfully!"
    echo ""
fi

# Check if backend is running
echo "🔍 Checking backend connection..."
if curl -s http://localhost:8080/api/products/health > /dev/null; then
    echo "✅ Backend is running and accessible"
else
    echo "⚠️  Warning: Backend is not accessible at http://localhost:8080"
    echo "   Make sure your Spring Boot backend is running first!"
    echo "   You can start it with: ./run.sh (from the root directory)"
    echo ""
    read -p "Do you want to continue anyway? (y/N): " -n 1 -r
    echo
    if [[ ! $REPLY =~ ^[Yy]$ ]]; then
        echo "❌ Frontend startup cancelled."
        exit 1
    fi
fi

echo ""
echo "🌐 Starting React development server..."
echo "   Frontend will be available at: http://localhost:3000"
echo "   Backend API: http://localhost:8080"
echo ""
echo "Press Ctrl+C to stop the server"
echo ""

# Start the React development server
npm start
