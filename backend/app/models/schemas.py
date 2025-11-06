# Request / Response Models

from pydantic import BaseModel, Field
from typing import List


class SearchQuery(BaseModel):
    query: str = Field(
        ...,  
        min_length=1,
        max_length=500,
        description="Search query string",
        example="employment contract"
    )
    
    class Config:
        json_schema_extra = {
            "example": {
                "query": "employment contract"
            }
        }


class DocumentResult(BaseModel):
    id: int = Field(..., description="Document ID")
    title: str = Field(..., description="Document title")
    type: str = Field(..., description="Document type/category")
    date: str = Field(..., description="Document date")
    parties: List[str] = Field(..., description="Parties involved")
    summary: str = Field(..., description="Brief summary")
    content: str = Field(..., description="Full document content")
    relevance_score: float = Field(
        ..., 
        ge=0.0,  
        le=1.0,  
        description="Relevance score (0-1)"
    )


class SearchResponse(BaseModel):
    success: bool = Field(..., description="Whether the search was successful")
    query: str = Field(..., description="Original search query")
    total_found: int = Field(..., ge=0, description="Total number of documents found")
    results: List[DocumentResult] = Field(..., description="List of matching documents")
    processing_time: float = Field(..., description="Time taken to process (seconds)")
    
    class Config:
        json_schema_extra = {
            "example": {
                "success": True,
                "query": "employment",
                "total_found": 1,
                "results": [{
                    "id": 1,
                    "title": "Employment Agreement",
                    "type": "Employment Contract",
                    "date": "2023-01-15",
                    "parties": ["Tech Corp", "John Smith"],
                    "summary": "Employment contract",
                    "content": "Full content...",
                    "relevance_score": 0.85
                }],
                "processing_time": 0.003
            }
        }


class ErrorResponse(BaseModel):
    """
    Model for error responses
    """
    success: bool = Field(default=False, description="Always false for errors")
    error: str = Field(..., description="Error message")
    detail: str = Field(default="", description="Detailed error information")