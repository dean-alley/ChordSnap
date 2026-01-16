#!/bin/bash

# ChordSnap Backend Startup Script

echo "🎵 Starting ChordSnap Backend..."

# Check if virtual environment exists
if [ ! -d "venv" ]; then
    echo "❌ Virtual environment not found. Please run setup first:"
    echo "   python -m venv venv"
    echo "   source venv/bin/activate"
    echo "   pip install -r requirements.txt"
    exit 1
fi

# Activate virtual environment
echo "📦 Activating virtual environment..."
source venv/bin/activate

# Check if .env exists
if [ ! -f ".env" ]; then
    echo "⚠️  .env file not found. Creating from template..."
    cp .env.example .env
    echo "⚠️  Please edit .env with your ACRCloud credentials before running again."
    exit 1
fi

# Check if ACRCloud credentials are set
source .env
if [ -z "$ACRCLOUD_ACCESS_KEY" ] || [ "$ACRCLOUD_ACCESS_KEY" = "your_access_key_here" ]; then
    echo "⚠️  ACRCloud credentials not configured in .env file"
    echo "   Please add your credentials to continue."
    exit 1
fi

# Start server
echo "🚀 Starting FastAPI server..."
echo "📍 Server will be available at: http://localhost:8000"
echo "📖 API documentation at: http://localhost:8000/docs"
echo ""
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
