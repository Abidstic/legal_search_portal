<!-- CREATED USING AI -->

# Legal Document Search API - Backend

FastAPI backend for the Legal Document Search Portal. Provides REST API endpoints for searching and retrieving legal documents.

## Tech Stack

-   **Python**: 3.11+
-   **FastAPI**: Modern, fast web framework
-   **Uvicorn**: ASGI server
-   **Pydantic**: Data validation

## Project Structure

```
backend/
├── app/
│   ├── __init__.py
│   ├── main.py              # FastAPI application entry point
│   ├── routes.py            # API route handlers
│   ├── core/
│   │   └── config.py        # Configuration settings
│   ├── data/
│   │   └── mock_data.py     # Mock legal documents database
│   ├── models/
│   │   └── schemas.py       # Pydantic models
│   └── services/
│       └── search.py        # Search logic
├── requirements.txt         # Python dependencies
├── run.sh                   # Quick start script
└── Dockerfile              # Docker configuration
```

## Features

-   **GET /api/documents** - Retrieve all legal documents
-   **POST /api/search** - Search documents by query
-   **GET /api/documents/{doc_id}** - Get specific document by ID
-   Mock database with 3 hardcoded legal documents
-   Keyword-based search functionality
-   CORS enabled for frontend integration
-   Automatic API documentation (Swagger UI)

## Setup Instructions

### Option 1: Using Docker (Recommended)

```bash
# From project root
docker-compose up backend
```

The API will be available at: http://localhost:8001

### Option 2: Manual Setup

#### Prerequisites

-   Python 3.11 or higher
-   pip package manager

#### Installation Steps

1. **Navigate to backend directory**

```bash
   cd backend
```

2. **Create virtual environment**

```bash
   python3 -m venv .venv
```

3. **Activate virtual environment**
    - Linux/Mac:

```bash
     source .venv/bin/activate
```

-   Windows:

```bash
     .venv\Scripts\activate
```

4. **Install dependencies**

```bash
   pip install -r requirements.txt
```

5. **Run the server**

```bash
   uvicorn app.main:app --host 0.0.0.0 --port 8001 --reload
```

Or use the provided script:

```bash
   chmod +x run.sh
   ./run.sh
```

### Option 3: Quick Start Script

```bash
chmod +x run.sh
./run.sh
```

The script automatically:

-   Creates virtual environment if not exists
-   Installs dependencies
-   Starts the FastAPI server

## API Endpoints

### Base URL

```
http://localhost:8001
```

### 1. Get All Documents

```http
GET /api/documents
```

**Response:**

```json
[
    {
        "id": 1,
        "title": "Employment Agreement - Tech Corp vs John Smith",
        "type": "Employment Contract",
        "date": "2023-01-15",
        "parties": ["Tech Corp", "John Smith"],
        "summary": "Employment contract for Senior Software Engineer position",
        "content": "...",
        "relevance_score": 1.0
    }
]
```

### 2. Search Documents

```http
POST /api/search
Content-Type: application/json

{
  "query": "employment"
}
```

**Response:**

```json
{
  "success": true,
  "query": "employment",
  "total_found": 1,
  "results": [...],
  "processing_time": 0.003
}
```

### 3. Get Document by ID

```http
GET /api/documents/{doc_id}
```

**Response:**

```json
{
  "id": 1,
  "title": "...",
  "type": "...",
  "date": "...",
  "parties": [...],
  "summary": "...",
  "content": "...",
  "relevance_score": 1.0
}
```

## API Documentation

Once the server is running, visit:

-   **Swagger UI**: http://localhost:8001/docs
-   **ReDoc**: http://localhost:8001/redoc

## Mock Data

The application includes 3 hardcoded legal documents:

1. Employment Agreement - Tech Corp vs John Smith
2. Commercial Lease Agreement - Downtown Office Space
3. Non-Disclosure Agreement - Startup Ventures LLC

Data is stored in `app/data/mock_data.py`

## Search Functionality

The search algorithm:

-   Searches through document title, type, summary, and content
-   Case-insensitive matching
-   Returns relevance score (0.0 to 1.0)
-   Sorts results by relevance

## Environment Variables

No environment variables required for basic setup. The application uses default configuration:

-   Host: 0.0.0.0
-   Port: 8001
-   CORS: Enabled for localhost:3000 and localhost:5173

## Development

### Running Tests

```bash
# Add pytest if needed
pip install pytest
pytest
```

### Code Structure

-   **main.py**: FastAPI app initialization, CORS setup, route inclusion
-   **routes.py**: API endpoint definitions
-   **search.py**: Search logic and relevance scoring
-   **mock_data.py**: Hardcoded legal documents
-   **schemas.py**: Request/response models

## Troubleshooting

**Port already in use:**

```bash
# Change port in run.sh or use:
uvicorn app.main:app --host 0.0.0.0 --port 8002 --reload
```

**CORS errors:**

-   Check `allow_origins` in `main.py`
-   Ensure frontend URL is included

**Module not found:**

```bash
# Reinstall dependencies
pip install -r requirements.txt --force-reinstall
```

## Production Deployment

For production, consider:

-   Remove `--reload` flag
-   Use proper database instead of mock data
-   Add authentication/authorization
-   Configure proper CORS origins
-   Use environment variables for configuration
-   Add logging and monitoring
