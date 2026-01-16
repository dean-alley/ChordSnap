"""
API routes for audio analysis
"""
from fastapi import APIRouter, HTTPException, UploadFile, File
from fastapi.responses import JSONResponse
import base64
from ..models.schemas import (
    AnalysisRequest,
    AnalysisResponse,
    SongMetadata,
    AudioAnalysis
)
from ..services.acrcloud_service import acrcloud_service
from ..services.audio_analysis_service import audio_analysis_service
from ..config import settings

router = APIRouter(prefix="/api", tags=["analysis"])


@router.post("/analyze", response_model=AnalysisResponse)
async def analyze_audio(request: AnalysisRequest):
    """
    Analyze audio clip for song identification and chord detection

    Args:
        request: AnalysisRequest with base64 encoded audio

    Returns:
        AnalysisResponse with song metadata and audio analysis
    """
    try:
        # Decode base64 audio
        try:
            audio_data = base64.b64decode(request.audio_base64)
        except Exception as e:
            raise HTTPException(
                status_code=400,
                detail=f"Invalid base64 audio data: {str(e)}"
            )

        # Check file size
        max_size_bytes = settings.max_audio_size_mb * 1024 * 1024
        if len(audio_data) > max_size_bytes:
            raise HTTPException(
                status_code=400,
                detail=f"Audio file too large. Max size: {settings.max_audio_size_mb}MB"
            )

        # Step 1: Identify song with ACRCloud
        song_metadata = None
        try:
            song_metadata = acrcloud_service.identify_song(audio_data)
        except Exception as e:
            print(f"ACRCloud identification error: {e}")

        # Step 2: Analyze audio with Essentia
        analysis = None
        try:
            analysis = audio_analysis_service.analyze(audio_data)
        except Exception as e:
            print(f"Audio analysis error: {e}")
            raise HTTPException(
                status_code=500,
                detail=f"Audio analysis failed: {str(e)}"
            )

        # Build response
        if song_metadata or analysis:
            return AnalysisResponse(
                success=True,
                song=song_metadata,
                analysis=analysis,
                message="Analysis completed successfully" if song_metadata else "Song not identified, but audio analysis completed"
            )
        else:
            return AnalysisResponse(
                success=False,
                error="Could not identify song or analyze audio",
                message="Please try with a different audio clip"
            )

    except HTTPException:
        raise
    except Exception as e:
        print(f"Unexpected error: {e}")
        raise HTTPException(
            status_code=500,
            detail=f"Internal server error: {str(e)}"
        )


@router.post("/analyze-file", response_model=AnalysisResponse)
async def analyze_audio_file(file: UploadFile = File(...)):
    """
    Analyze audio file upload

    Args:
        file: Uploaded audio file

    Returns:
        AnalysisResponse with song metadata and audio analysis
    """
    try:
        # Read file data
        audio_data = await file.read()

        # Check file size
        max_size_bytes = settings.max_audio_size_mb * 1024 * 1024
        if len(audio_data) > max_size_bytes:
            raise HTTPException(
                status_code=400,
                detail=f"Audio file too large. Max size: {settings.max_audio_size_mb}MB"
            )

        # Identify song
        song_metadata = None
        try:
            song_metadata = acrcloud_service.identify_song(audio_data)
        except Exception as e:
            print(f"ACRCloud identification error: {e}")

        # Analyze audio
        analysis = None
        try:
            analysis = audio_analysis_service.analyze(audio_data)
        except Exception as e:
            print(f"Audio analysis error: {e}")
            raise HTTPException(
                status_code=500,
                detail=f"Audio analysis failed: {str(e)}"
            )

        if song_metadata or analysis:
            return AnalysisResponse(
                success=True,
                song=song_metadata,
                analysis=analysis,
                message="Analysis completed successfully" if song_metadata else "Song not identified, but audio analysis completed"
            )
        else:
            return AnalysisResponse(
                success=False,
                error="Could not identify song or analyze audio"
            )

    except HTTPException:
        raise
    except Exception as e:
        raise HTTPException(
            status_code=500,
            detail=f"Internal server error: {str(e)}"
        )
