"""
ChordSnap FastAPI Backend
Main application entry point
"""
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .config import settings
from .routers import analyze
from .models.schemas import HealthResponse

# Create FastAPI app
app = FastAPI(
    title="ChordSnap API",
    description="Audio analysis and song identification API",
    version="1.0.0",
    docs_url="/docs",
    redoc_url="/redoc"
)

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=settings.origins_list,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Include routers
app.include_router(analyze.router)


@app.get("/", response_model=HealthResponse)
async def root():
    """Root endpoint - health check"""
    return HealthResponse(
        status="healthy",
        version="1.0.0",
        services={
            "acrcloud": bool(settings.acrcloud_access_key),
            "essentia": True,
            "api": True
        }
    )


@app.get("/health", response_model=HealthResponse)
async def health_check():
    """Detailed health check endpoint"""
    return HealthResponse(
        status="healthy",
        version="1.0.0",
        services={
            "acrcloud": bool(settings.acrcloud_access_key and settings.acrcloud_access_secret),
            "essentia": True,
            "api": True,
            "cors": True
        }
    )


if __name__ == "__main__":
    import uvicorn
    uvicorn.run(
        "app.main:app",
        host=settings.backend_host,
        port=settings.backend_port,
        reload=settings.backend_reload
    )
