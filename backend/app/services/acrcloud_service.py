"""
ACRCloud integration for song identification
"""
import base64
import hashlib
import hmac
import time
import requests
from typing import Optional, Dict, Any
from ..config import settings
from ..models.schemas import SongMetadata


class ACRCloudService:
    """Service for interacting with ACRCloud API"""

    def __init__(self):
        self.access_key = settings.acrcloud_access_key
        self.access_secret = settings.acrcloud_access_secret
        self.host = settings.acrcloud_host
        self.endpoint = "/v1/identify"
        self.timeout = 10  # seconds

    def _generate_signature(
        self,
        method: str,
        uri: str,
        access_key: str,
        access_secret: str,
        timestamp: str
    ) -> str:
        """Generate request signature for ACRCloud API"""
        string_to_sign = f"{method}\n{uri}\n{access_key}\naudio\n1\n{timestamp}"
        signature = hmac.new(
            access_secret.encode('utf-8'),
            string_to_sign.encode('utf-8'),
            hashlib.sha1
        ).digest()
        return base64.b64encode(signature).decode('utf-8')

    def identify_song(self, audio_data: bytes) -> Optional[SongMetadata]:
        """
        Identify song from audio data

        Args:
            audio_data: Raw audio bytes

        Returns:
            SongMetadata object if successful, None otherwise
        """
        # Skip song identification if credentials not configured
        if not self.access_key or not self.access_secret:
            print("ACRCloud credentials not configured - skipping song identification")
            return None

        timestamp = str(int(time.time()))
        signature = self._generate_signature(
            "POST",
            self.endpoint,
            self.access_key,
            self.access_secret,
            timestamp
        )

        # Prepare request
        url = f"https://{self.host}{self.endpoint}"

        files = {
            'sample': ('audio.wav', audio_data, 'audio/wav')
        }

        data = {
            'access_key': self.access_key,
            'sample_bytes': len(audio_data),
            'timestamp': timestamp,
            'signature': signature,
            'data_type': 'audio',
            'signature_version': '1'
        }

        try:
            response = requests.post(
                url,
                files=files,
                data=data,
                timeout=self.timeout
            )
            response.raise_for_status()
            result = response.json()

            # Parse response
            if result.get('status', {}).get('code') == 0:
                metadata = result.get('metadata', {})
                music_list = metadata.get('music', [])

                if music_list:
                    song_data = music_list[0]

                    # Extract external IDs
                    spotify_id = None
                    isrc = None

                    external_metadata = song_data.get('external_metadata', {})
                    if 'spotify' in external_metadata:
                        spotify_data = external_metadata['spotify']
                        if isinstance(spotify_data, list) and spotify_data:
                            spotify_id = spotify_data[0].get('track', {}).get('id')

                    external_ids = song_data.get('external_ids', {})
                    if 'isrc' in external_ids:
                        isrc = external_ids['isrc']

                    return SongMetadata(
                        title=song_data.get('title', 'Unknown'),
                        artist=', '.join([artist['name'] for artist in song_data.get('artists', [])]),
                        album=song_data.get('album', {}).get('name'),
                        release_date=song_data.get('release_date'),
                        duration_ms=song_data.get('duration_ms'),
                        label=song_data.get('label'),
                        spotify_id=spotify_id,
                        isrc=isrc
                    )

            return None

        except requests.exceptions.RequestException as e:
            print(f"ACRCloud API error: {e}")
            return None
        except (KeyError, IndexError, ValueError) as e:
            print(f"Error parsing ACRCloud response: {e}")
            return None


# Global service instance
acrcloud_service = ACRCloudService()
