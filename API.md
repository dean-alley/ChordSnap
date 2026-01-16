# ChordSnap API Documentation

Complete API reference for ChordSnap backend.

## Base URL

**Development:** `http://localhost:8000`
**Production:** `https://your-domain.com`

## Authentication

Current version does not require authentication. Future versions may implement API key authentication.

---

## Endpoints

### Health Check

#### GET /

Check if the API is running.

**Response:**
```json
{
  "status": "healthy",
  "version": "1.0.0",
  "services": {
    "acrcloud": true,
    "essentia": true,
    "api": true
  }
}
```

**Status Codes:**
- `200 OK` - Service is healthy
- `503 Service Unavailable` - Service is down

---

#### GET /health

Detailed health check with service status.

**Response:**
```json
{
  "status": "healthy",
  "version": "1.0.0",
  "services": {
    "acrcloud": true,
    "essentia": true,
    "api": true,
    "cors": true
  }
}
```

---

### Audio Analysis

#### POST /api/analyze

Analyze audio from base64-encoded data.

**Request Headers:**
```
Content-Type: application/json
```

**Request Body:**
```json
{
  "audio_base64": "UklGRiQAAABXQVZFZm10IBAAAAABA..."
}
```

**Parameters:**
- `audio_base64` (string, required): Base64-encoded audio file (WAV recommended)

**Success Response (200 OK):**
```json
{
  "success": true,
  "song": {
    "title": "Let It Be",
    "artist": "The Beatles",
    "album": "Let It Be",
    "release_date": "1970",
    "duration_ms": 243000,
    "label": "Apple Records",
    "spotify_id": "7iN1s7xHE4ifF5povM6A48",
    "isrc": "GBAYE0601700"
  },
  "analysis": {
    "key": "C Major",
    "bpm": 76.5,
    "chords": [
      {
        "time": 0.0,
        "chord": "C"
      },
      {
        "time": 2.5,
        "chord": "G"
      },
      {
        "time": 5.0,
        "chord": "Am"
      },
      {
        "time": 7.5,
        "chord": "F"
      }
    ],
    "confidence": 0.92
  },
  "message": "Analysis completed successfully"
}
```

**Song Not Found Response (200 OK):**
```json
{
  "success": true,
  "song": null,
  "analysis": {
    "key": "G Major",
    "bpm": 120.0,
    "chords": [
      {
        "time": 0.0,
        "chord": "G"
      }
    ],
    "confidence": 0.78
  },
  "message": "Song not identified, but audio analysis completed"
}
```

**Error Response (400 Bad Request):**
```json
{
  "success": false,
  "error": "Invalid base64 audio data",
  "song": null,
  "analysis": null
}
```

**Error Response (500 Internal Server Error):**
```json
{
  "success": false,
  "error": "Audio analysis failed: [error details]",
  "song": null,
  "analysis": null
}
```

**Status Codes:**
- `200 OK` - Analysis completed (check `success` field)
- `400 Bad Request` - Invalid input data
- `500 Internal Server Error` - Server processing error

---

#### POST /api/analyze-file

Analyze audio from file upload (multipart).

**Request Headers:**
```
Content-Type: multipart/form-data
```

**Form Data:**
- `file` (file, required): Audio file (WAV, MP3, M4A)

**Example using cURL:**
```bash
curl -X POST http://localhost:8000/api/analyze-file \
  -F "file=@recording.wav"
```

**Example using JavaScript:**
```javascript
const formData = new FormData();
formData.append('file', audioFile);

const response = await fetch('http://localhost:8000/api/analyze-file', {
  method: 'POST',
  body: formData
});

const result = await response.json();
```

**Success Response:** Same as `/api/analyze`

**Status Codes:** Same as `/api/analyze`

---

## Data Models

### SongMetadata

Song identification information from ACRCloud.

```typescript
{
  title: string;           // Song title
  artist: string;          // Artist name(s)
  album?: string;          // Album name (optional)
  release_date?: string;   // Release date (optional)
  duration_ms?: number;    // Duration in milliseconds (optional)
  label?: string;          // Record label (optional)
  spotify_id?: string;     // Spotify track ID (optional)
  isrc?: string;           // ISRC code (optional)
}
```

### AudioAnalysis

Audio analysis results from Essentia.

```typescript
{
  key: string;             // Musical key (e.g., "C Major", "A Minor")
  bpm?: number;            // Beats per minute (optional)
  chords: ChordSegment[];  // Chord progression
  confidence?: number;     // Analysis confidence (0-1, optional)
}
```

### ChordSegment

Individual chord with timing information.

```typescript
{
  time: number;            // Time in seconds
  chord: string;           // Chord name (e.g., "C", "Am", "G7")
}
```

### AnalysisResponse

Complete API response structure.

```typescript
{
  success: boolean;        // Whether analysis succeeded
  song?: SongMetadata;     // Song info (null if not found)
  analysis?: AudioAnalysis; // Audio analysis (null if failed)
  error?: string;          // Error message (if failed)
  message?: string;        // Additional information
}
```

---

## Error Handling

### Error Codes

| Status | Meaning | Common Causes |
|--------|---------|---------------|
| 400 | Bad Request | Invalid audio data, file too large |
| 500 | Server Error | Analysis failure, service unavailable |
| 503 | Service Unavailable | Backend service down |

### Error Response Format

All errors follow this structure:

```json
{
  "detail": "Error description",
  "status_code": 400
}
```

Or for analysis endpoints:

```json
{
  "success": false,
  "error": "Detailed error message",
  "song": null,
  "analysis": null
}
```

---

## Rate Limiting

**Current:** No rate limiting (MVP)

**Recommended for Production:**
- 100 requests per minute per IP
- 1000 requests per day per IP
- Implement using middleware or API gateway

---

## Best Practices

### Audio Format

**Recommended:**
- Format: WAV (uncompressed)
- Sample Rate: 44100 Hz
- Channels: Mono
- Duration: 5-10 seconds

**Supported:**
- WAV, MP3, M4A, OGG
- Sample rates: 22050 Hz - 48000 Hz
- Mono or stereo

### File Size

- **Maximum:** 10 MB (configurable)
- **Recommended:** < 1 MB
- Compress audio if needed while maintaining quality

### Timeout

- **Default:** 30 seconds
- Long audio files may timeout
- Keep recordings to 10 seconds or less

### Error Handling

Always check the `success` field:

```javascript
const result = await analyzeAudio(audioData);

if (result.success) {
  if (result.song) {
    // Song identified
    console.log(result.song.title);
  }
  if (result.analysis) {
    // Analysis available
    console.log(result.analysis.key);
  }
} else {
  // Handle error
  console.error(result.error);
}
```

---

## Examples

### cURL

```bash
# Analyze from file
curl -X POST http://localhost:8000/api/analyze-file \
  -F "file=@sample.wav" \
  | jq .

# Health check
curl http://localhost:8000/health | jq .
```

### JavaScript (Fetch)

```javascript
// Convert file to base64
const toBase64 = (file) => {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = () => resolve(reader.result.split(',')[1]);
    reader.onerror = reject;
  });
};

// Analyze audio
const analyzeAudio = async (audioFile) => {
  const base64Audio = await toBase64(audioFile);

  const response = await fetch('http://localhost:8000/api/analyze', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      audio_base64: base64Audio
    })
  });

  return await response.json();
};

// Usage
const result = await analyzeAudio(myAudioFile);
console.log(result);
```

### Python (Requests)

```python
import requests
import base64

# Read audio file
with open('sample.wav', 'rb') as f:
    audio_data = f.read()

# Convert to base64
audio_base64 = base64.b64encode(audio_data).decode('utf-8')

# Send request
response = requests.post(
    'http://localhost:8000/api/analyze',
    json={'audio_base64': audio_base64},
    timeout=30
)

# Parse response
result = response.json()

if result['success']:
    print(f"Song: {result['song']['title']}")
    print(f"Key: {result['analysis']['key']}")
    print(f"BPM: {result['analysis']['bpm']}")
else:
    print(f"Error: {result['error']}")
```

### React Native (Expo)

```javascript
import * as FileSystem from 'expo-file-system';

const analyzeRecording = async (audioUri) => {
  try {
    // Read as base64
    const base64Audio = await FileSystem.readAsStringAsync(audioUri, {
      encoding: FileSystem.EncodingType.Base64,
    });

    // Send to API
    const response = await fetch('http://localhost:8000/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        audio_base64: base64Audio
      })
    });

    const result = await response.json();

    if (result.success) {
      console.log('Song:', result.song?.title);
      console.log('Key:', result.analysis?.key);
    }

    return result;
  } catch (error) {
    console.error('Analysis failed:', error);
    throw error;
  }
};
```

---

## Interactive Documentation

FastAPI provides auto-generated interactive documentation:

**Swagger UI:**
http://localhost:8000/docs

**ReDoc:**
http://localhost:8000/redoc

Use these interfaces to:
- View all endpoints
- Test API calls
- See request/response schemas
- Download OpenAPI specification

---

## WebSocket Support

Not currently supported. Future versions may include:
- Real-time analysis updates
- Live chord detection
- Progress streaming

---

## Versioning

**Current Version:** 1.0.0

API versioning strategy:
- Major version changes: Breaking changes
- Minor version changes: New features (backward compatible)
- Patch version changes: Bug fixes

---

## Support

For API issues:
- Check `/health` endpoint
- Review error messages
- Check backend logs
- Open GitHub issue

---

Last Updated: 2024
