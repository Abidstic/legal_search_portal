# Configuration settings for the application

from pydantic_settings import BaseSettings

class Settings(BaseSettings):

    # API settings

    API_TITLE: str = "Legal Document Search API"
    API_VERSION: str = "1.0.0"
    API_DESCRIPTION: str = "An API to search and retrieve legal documents."

    # CORS settings for frontend integration

    CORS_ORIGINS: list= ["http://localhost:5173", "http://127.0.0.1:5173", "http://localhost:3000", "http://127.0.0.1:3000"]


    # Server Settings
    HOST: str = "0.0.0.0"
    PORT: int = 8001

    # Search Settings
    MIN_RELEVANCE_SCORE: float = 0.5
    MAX_RESULTS: int = 10   

    class Config:
        case_sensitive = True


settings=Settings()