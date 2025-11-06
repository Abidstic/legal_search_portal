from fastapi import FastAPI,HTTPException
from fastapi.middleware.cors import CORSMiddleware
from app.api.routes import router
from app.core.config import settings

#create FastAPI instance
app= FastAPI(
    title=settings.API_TITLE, 
    description=settings.API_DESCRIPTION, 
    version=settings.API_VERSION
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.CORS_ORIGINS,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"]
)

#includes API router prefix all api will start with /api
app.include_router(router,prefix="/api")

# basic root endpoint
@app.get("/")
async def root():
    return {"message": "Legal Search API is running", "docs": "/docs"}