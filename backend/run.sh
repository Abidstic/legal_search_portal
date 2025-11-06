#!/bin/bash

# stops if error occurs
set -e

# Check if virtual environment exists
if [ ! -d ".venv" ]; then
    echo "Virtual environment not found. Creating one..."
    python3 -m venv .venv
    source .venv/bin/activate
    echo "Installing dependencies..."
    pip install -r requirements.txt
else
    # Activate virtual environment
    source .venv/bin/activate
fi

# Run uvicorn with settings
echo "Starting FastAPI server..."
uvicorn app.main:app --host 0.0.0.0 --port 8001 --reload