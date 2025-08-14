#!/bin/bash

# Buyers Service Start Script

echo "🚀 Starting Buyers Service..."

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

# Install dependencies if node_modules doesn't exist
if [ ! -d "node_modules" ]; then
    echo "📦 Installing dependencies..."
    npm install
fi

# Check if MongoDB is running (optional check)
if command -v mongod &> /dev/null; then
    if ! pgrep -x "mongod" > /dev/null; then
        echo "⚠️  MongoDB doesn't appear to be running. Make sure MongoDB is started."
    else
        echo "✅ MongoDB is running"
    fi
fi

# Set environment
export NODE_ENV=development

# Start the service
echo "🌟 Starting Buyers Service on port 3006..."
echo "📖 API Documentation will be available at: http://localhost:3006/docs"
echo "🏥 Health check available at: http://localhost:3006/health"
echo ""

npm run start:dev
