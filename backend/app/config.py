"""
Configuration management for ChordSnap backend
"""
from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    """Application settings"""

    # ACRCloud Configuration
    acrcloud_access_key: str = ""
    acrcloud_access_secret: str = ""
    acrcloud_host: str = "identify-us-west-2.acrcloud.com"

    # Server Configuration
    backend_host: str = "0.0.0.0"
    backend_port: int = 8000
    backend_reload: bool = True

    # CORS Configuration
    allowed_origins: str = "http://localhost:19000,http://localhost:19006"

    # Audio Processing
    max_audio_size_mb: int = 10
    audio_sample_rate: int = 44100

    class Config:
        env_file = ".env"
        case_sensitive = False

    @property
    def origins_list(self) -> List[str]:
        """Convert allowed_origins string to list"""
        return [origin.strip() for origin in self.allowed_origins.split(",")]


# Global settings instance
settings = Settings()
