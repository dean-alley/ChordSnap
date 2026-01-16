"""
Pydantic models for request/response validation
"""
from pydantic import BaseModel, Field
from typing import List, Optional


class ChordSegment(BaseModel):
    """Individual chord segment with timing"""
    time: float = Field(..., description="Time in seconds")
    chord: str = Field(..., description="Chord name (e.g., 'C', 'Am', 'G7')")


class SongMetadata(BaseModel):
    """Song identification metadata"""
    title: str = Field(..., description="Song title")
    artist: str = Field(..., description="Artist name")
    album: Optional[str] = Field(None, description="Album name")
    release_date: Optional[str] = Field(None, description="Release date")
    duration_ms: Optional[int] = Field(None, description="Song duration in milliseconds")
    label: Optional[str] = Field(None, description="Record label")
    spotify_id: Optional[str] = Field(None, description="Spotify track ID")
    isrc: Optional[str] = Field(None, description="ISRC code")


class AudioAnalysis(BaseModel):
    """Audio analysis results"""
    key: str = Field(..., description="Musical key (e.g., 'C Major', 'A Minor')")
    bpm: Optional[float] = Field(None, description="Beats per minute")
    chords: List[ChordSegment] = Field(..., description="Chord progression timeline")
    confidence: Optional[float] = Field(None, description="Overall confidence score")


class AnalysisRequest(BaseModel):
    """Request for audio analysis"""
    audio_base64: str = Field(..., description="Base64 encoded audio data")


class AnalysisResponse(BaseModel):
    """Complete analysis response"""
    success: bool = Field(..., description="Whether analysis was successful")
    song: Optional[SongMetadata] = Field(None, description="Song identification results")
    analysis: Optional[AudioAnalysis] = Field(None, description="Audio analysis results")
    error: Optional[str] = Field(None, description="Error message if failed")
    message: Optional[str] = Field(None, description="Additional information")


class HealthResponse(BaseModel):
    """Health check response"""
    status: str = Field(..., description="Service status")
    version: str = Field(..., description="API version")
    services: dict = Field(..., description="Status of individual services")
