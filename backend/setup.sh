#!/bin/bash

# ChordSnap Backend Setup Script

echo "🎵 ChordSnap Backend Setup"
echo "=========================="
echo ""

# Check Python version
echo "Checking Python version..."
python_version=$(python3 --version 2>&1 | grep -oP '\d+\.\d+')
if (( $(echo "$python_version < 3.9" | bc -l) )); then
    echo "❌ Python 3.9+ is required. You have Python $python_version"
    exit 1
fi
echo "✅ Python version: $python_version"

# Create virtual environment
echo ""
echo "Creating virtual environment..."
python3 -m venv venv
echo "✅ Virtual environment created"

# Activate virtual environment
echo ""
echo "Activating virtual environment..."
source venv/bin/activate
echo "✅ Virtual environment activated"

# Install dependencies
echo ""
echo "Installing Python dependencies..."
echo "(This may take a few minutes, especially for Essentia)"
pip install --upgrade pip
pip install -r requirements.txt
echo "✅ Dependencies installed"

# Create .env file
echo ""
if [ -f ".env" ]; then
    echo "⚠️  .env file already exists, skipping..."
else
    echo "Creating .env file from template..."
    cp .env.example .env
    echo "✅ .env file created"
fi

echo ""
echo "=========================="
echo "✅ Setup complete!"
echo ""
echo "Next steps:"
echo "1. Edit .env file with your ACRCloud credentials"
echo "2. Run: ./run.sh"
echo "   Or: source venv/bin/activate && uvicorn app.main:app --reload"
echo ""
