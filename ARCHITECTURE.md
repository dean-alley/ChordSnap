# ChordSnap Architecture

Detailed technical architecture and design decisions for ChordSnap.

## Table of Contents

1. [System Overview](#system-overview)
2. [Technology Stack](#technology-stack)
3. [Backend Architecture](#backend-architecture)
4. [Frontend Architecture](#frontend-architecture)
5. [Data Flow](#data-flow)
6. [API Design](#api-design)
7. [Audio Processing Pipeline](#audio-processing-pipeline)
8. [Deployment Architecture](#deployment-architecture)

---

## System Overview

ChordSnap is a client-server application that analyzes audio to identify songs and detect musical features like chords and key.

```
┌─────────────────┐
│  Mobile Device  │
│  (React Native) │
└────────┬────────┘
         │ HTTP/REST
         ▼
┌─────────────────┐
│   FastAPI       │
│   Backend       │
└────────┬────────┘
         │
    ┌────┴─────┐
    ▼          ▼
┌────────┐ ┌────────┐
│ACRCloud│ │Essentia│
│  API   │ │Analysis│
└────────┘ └────────┘
```

### Design Principles

1. **Separation of Concerns:** Frontend handles UI/UX, backend handles processing
2. **Modularity:** Each service (ACRCloud, Essentia) is isolated
3. **Scalability:** Stateless backend for horizontal scaling
4. **Performance:** Async processing, optimized audio handling
5. **User Experience:** Fast feedback, clear error messages

---

## Technology Stack

### Frontend

| Component | Technology | Reason |
|-----------|-----------|---------|
| Framework | React Native | Cross-platform mobile development |
| Build Tool | Expo | Simplified development workflow |
| UI Library | React Native Paper | Material Design components |
| Audio | expo-av | Native audio recording |
| HTTP Client | Axios | Promise-based HTTP requests |
| Navigation | React Navigation | Standard RN navigation |

### Backend

| Component | Technology | Reason |
|-----------|-----------|---------|
| Framework | FastAPI | Modern, fast, async Python web framework |
| Audio Analysis | Essentia | Industry-standard music analysis |
| Song ID | ACRCloud | Best-in-class audio fingerprinting |
| Server | Uvicorn | ASGI server with async support |
| Validation | Pydantic | Data validation and serialization |
| Container | Docker | Consistent deployment environment |

---

## Backend Architecture

### Directory Structure

```
backend/
├── app/
│   ├── main.py              # FastAPI app entry point
│   ├── config.py            # Configuration management
│   ├── models/
│   │   └── schemas.py       # Pydantic models
│   ├── routers/
│   │   └── analyze.py       # API endpoints
│   ├── services/
│   │   ├── acrcloud_service.py     # ACRCloud integration
│   │   └── audio_analysis_service.py  # Essentia processing
│   └── utils/               # Utility functions
├── requirements.txt
└── Dockerfile
```

### Service Layer Pattern

Each external service is wrapped in a service class:

**ACRCloudService:**
- Handles authentication and API calls
- Parses responses into structured data
- Manages error handling and retries

**AudioAnalysisService:**
- Loads audio data
- Runs Essentia algorithms
- Extracts musical features
- Returns structured analysis

### Configuration Management

Environment-based configuration using Pydantic Settings:
- Type-safe configuration
- Automatic validation
- Easy testing with overrides

---

## Frontend Architecture

### Directory Structure

```
frontend/
├── src/
│   ├── components/
│   │   ├── RecordButton.js     # Recording UI
│   │   ├── ChordDisplay.js     # Chord visualization
│   │   └── SongInfo.js         # Song metadata display
│   ├── screens/
│   │   └── HomeScreen.js       # Main screen
│   ├── services/
│   │   ├── api.js              # Backend API client
│   │   └── audioRecorder.js    # Audio recording logic
│   └── utils/
├── App.js                      # App entry point
└── package.json
```

### Component Architecture

**Atomic Design Pattern:**
- **Components:** Reusable UI elements (RecordButton, ChordDisplay)
- **Screens:** Complete views (HomeScreen)
- **Services:** Business logic (API, audio recording)

### State Management

Simple local state with React hooks:
- `useState` for component state
- `useEffect` for side effects
- No global state needed for MVP

---

## Data Flow

### Recording and Analysis Flow

```
1. User Action
   └─> Tap Record Button

2. Frontend
   ├─> Request microphone permission
   ├─> Start audio recording
   ├─> Show recording UI (timer, pulse animation)
   └─> Auto-stop at 10 seconds

3. Recording Complete
   ├─> Stop recording
   ├─> Get file URI
   └─> Convert to base64

4. API Request
   ├─> POST /api/analyze
   ├─> Send base64 audio
   └─> Show loading state

5. Backend Processing
   ├─> Decode audio
   ├─> Parallel processing:
   │   ├─> ACRCloud identification
   │   └─> Essentia analysis
   └─> Combine results

6. Response
   ├─> Parse JSON response
   ├─> Update UI state
   └─> Display results

7. User Views
   ├─> Song metadata
   ├─> Musical key
   ├─> Chord progression
   └─> BPM
```

---

## API Design

### RESTful Endpoints

**POST /api/analyze**
- Accepts: Base64-encoded audio
- Returns: Complete analysis (song + audio features)
- Timeout: 30 seconds

**POST /api/analyze-file**
- Accepts: Multipart file upload
- Returns: Same as /api/analyze
- Use case: File-based analysis

**GET /health**
- Returns: Service health status
- Use case: Monitoring, deployment checks

### Request/Response Format

**Request:**
```json
{
  "audio_base64": "UklGRiQAAABXQVZFZm10..."
}
```

**Success Response:**
```json
{
  "success": true,
  "song": {
    "title": "Let It Be",
    "artist": "The Beatles",
    "album": "Let It Be",
    "release_date": "1970",
    "spotify_id": "..."
  },
  "analysis": {
    "key": "C Major",
    "bpm": 76,
    "chords": [
      {"time": 0.0, "chord": "C"},
      {"time": 2.5, "chord": "G"},
      {"time": 5.0, "chord": "Am"}
    ],
    "confidence": 0.92
  }
}
```

**Error Response:**
```json
{
  "success": false,
  "error": "Song not identified",
  "message": "Please try with a different audio clip"
}
```

---

## Audio Processing Pipeline

### Essentia Processing Flow

```
Audio Input (WAV)
    ↓
Convert to Mono (44.1kHz)
    ↓
Frame-based Processing
    ↓
┌───────────────────┐
│  Spectrum Analysis │
│  ↓                │
│  Spectral Peaks   │
│  ↓                │
│  HPCP Features    │
└───────────────────┘
    ↓
┌───────────────────┐
│  Key Detection    │
│  (Key algorithm)  │
└───────────────────┘
    ↓
┌───────────────────┐
│ Chord Detection   │
│ (ChordsDetection) │
└───────────────────┘
    ↓
┌───────────────────┐
│  BPM Detection    │
│ (RhythmExtractor) │
└───────────────────┘
    ↓
Structured Output
```

### Key Algorithms Used

1. **Key Detection:**
   - Algorithm: Essentia Key
   - Input: Full audio signal
   - Output: Key (C, D, E, etc.) + Scale (Major/Minor) + Confidence

2. **Chord Detection:**
   - Algorithm: ChordsDetection
   - Input: HPCP features (frame-based)
   - Output: Chord sequence with timestamps

3. **BPM Detection:**
   - Algorithm: RhythmExtractor2013
   - Input: Full audio signal
   - Output: Tempo in BPM

---

## Deployment Architecture

### Development Environment

```
Developer Machine
├── Frontend (Expo Dev Server)
│   └── localhost:19000
└── Backend (Uvicorn)
    └── localhost:8000
```

### Production Environment

```
┌─────────────────────────────┐
│  Mobile App Distribution    │
│  (App Store / Play Store)   │
└─────────────────────────────┘
          │
          ▼
┌─────────────────────────────┐
│   Load Balancer (HTTPS)     │
│   └─> SSL Termination       │
└─────────────────────────────┘
          │
          ▼
┌─────────────────────────────┐
│   Backend Instances (Docker)│
│   ├─> Instance 1            │
│   ├─> Instance 2            │
│   └─> Instance N            │
└─────────────────────────────┘
          │
     ┌────┴────┐
     ▼         ▼
┌─────────┐ ┌──────────┐
│ACRCloud │ │ Essentia │
│   API   │ │ Analysis │
└─────────┘ └──────────┘
```

### Container Architecture

**Docker Image Layers:**
1. Base: `python:3.9-slim`
2. System dependencies (ffmpeg, libsndfile)
3. Python packages
4. Application code

**Docker Compose Services:**
- Backend service
- Environment configuration
- Volume mounts for development
- Health checks

---

## Performance Considerations

### Optimization Strategies

1. **Parallel Processing:**
   - ACRCloud and Essentia run concurrently
   - Reduces total latency by ~50%

2. **Audio Preprocessing:**
   - Convert to mono immediately
   - Downsample if necessary
   - Minimize file size for transmission

3. **Caching:**
   - Consider caching analysis results
   - Cache by audio fingerprint hash

4. **Async Operations:**
   - FastAPI async endpoints
   - Non-blocking I/O operations

### Scalability

**Horizontal Scaling:**
- Stateless backend design
- No session storage
- Each request is independent

**Resource Requirements:**
- CPU: Moderate (Essentia processing)
- Memory: ~512MB per instance
- Storage: Minimal (temporary files only)

---

## Security Considerations

1. **Input Validation:**
   - File size limits (10MB default)
   - Audio format validation
   - Pydantic schema validation

2. **API Security:**
   - CORS configuration
   - Rate limiting (recommended)
   - API key authentication (future)

3. **Data Privacy:**
   - No audio storage by default
   - Temporary files cleaned up
   - No user tracking in MVP

---

## Future Enhancements

### Planned Features

1. **User Accounts:**
   - Save analysis history
   - Create playlists
   - Share results

2. **Real-time Analysis:**
   - Live chord detection
   - Jam mode overlay

3. **Advanced Features:**
   - Instrument isolation
   - MIDI export
   - Sheet music generation

4. **Performance:**
   - Edge computing for analysis
   - WebAssembly for client-side processing
   - Caching layer (Redis)

### Technical Debt

- Add comprehensive test suite
- Implement logging and monitoring
- Add error tracking (Sentry)
- Performance profiling
- Documentation improvements

---

## References

- [Essentia Algorithms](https://essentia.upf.edu/algorithms_reference.html)
- [FastAPI Best Practices](https://fastapi.tiangolo.com/tutorial/)
- [React Native Performance](https://reactnative.dev/docs/performance)
- [Audio Fingerprinting](https://en.wikipedia.org/wiki/Acoustic_fingerprint)

---

Last Updated: 2024
