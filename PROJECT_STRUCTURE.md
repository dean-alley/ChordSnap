# ChordSnap Project Structure

```
ChordSnap/
│
├── README.md                  # Main project documentation
├── SETUP.md                   # Detailed setup instructions
├── ARCHITECTURE.md            # Technical architecture documentation
├── API.md                     # API reference documentation
├── CONTRIBUTING.md            # Contribution guidelines
├── PROJECT_STRUCTURE.md       # This file
├── LICENSE                    # MIT License
├── .gitignore                 # Git ignore rules
│
├── backend/                   # Python FastAPI Backend
│   ├── app/
│   │   ├── __init__.py
│   │   ├── main.py           # FastAPI application entry point
│   │   ├── config.py         # Configuration management
│   │   │
│   │   ├── models/
│   │   │   ├── __init__.py
│   │   │   └── schemas.py    # Pydantic data models
│   │   │
│   │   ├── routers/
│   │   │   ├── __init__.py
│   │   │   └── analyze.py    # API endpoints for analysis
│   │   │
│   │   ├── services/
│   │   │   ├── __init__.py
│   │   │   ├── acrcloud_service.py      # ACRCloud integration
│   │   │   └── audio_analysis_service.py # Essentia audio processing
│   │   │
│   │   └── utils/
│   │       └── __init__.py
│   │
│   ├── requirements.txt       # Python dependencies
│   ├── Dockerfile            # Docker container configuration
│   ├── docker-compose.yml    # Docker Compose setup
│   ├── .dockerignore         # Docker ignore rules
│   ├── .env.example          # Environment variables template
│   ├── setup.sh              # Setup script
│   └── run.sh                # Run script
│
└── frontend/                  # React Native Mobile App
    ├── src/
    │   ├── components/
    │   │   ├── RecordButton.js      # Recording button with animation
    │   │   ├── ChordDisplay.js      # Chord progression display
    │   │   └── SongInfo.js          # Song metadata display
    │   │
    │   ├── screens/
    │   │   └── HomeScreen.js        # Main app screen
    │   │
    │   ├── services/
    │   │   ├── api.js               # Backend API client
    │   │   └── audioRecorder.js     # Audio recording service
    │   │
    │   └── utils/                   # Utility functions
    │
    ├── assets/                      # Images, icons, fonts
    ├── App.js                       # App entry point
    ├── app.json                     # Expo configuration
    ├── babel.config.js              # Babel configuration
    ├── package.json                 # Node dependencies
    └── .env.example                 # Environment variables template
```

## File Descriptions

### Root Level

| File | Description |
|------|-------------|
| README.md | Project overview, features, quick start |
| SETUP.md | Step-by-step setup guide for development |
| ARCHITECTURE.md | Technical architecture and design decisions |
| API.md | Complete API reference and examples |
| CONTRIBUTING.md | Guidelines for contributors |
| LICENSE | MIT License |
| .gitignore | Files to exclude from version control |

### Backend (`/backend`)

#### Core Application (`/backend/app`)

| File | Purpose |
|------|---------|
| main.py | FastAPI app initialization, CORS, routes |
| config.py | Environment-based configuration using Pydantic |

#### Data Models (`/backend/app/models`)

| File | Purpose |
|------|---------|
| schemas.py | Request/response models with validation |

#### API Routes (`/backend/app/routers`)

| File | Purpose |
|------|---------|
| analyze.py | POST /api/analyze and /api/analyze-file endpoints |

#### Services (`/backend/app/services`)

| File | Purpose |
|------|---------|
| acrcloud_service.py | Song identification via ACRCloud API |
| audio_analysis_service.py | Chord/key detection via Essentia |

#### Configuration Files

| File | Purpose |
|------|---------|
| requirements.txt | Python package dependencies |
| Dockerfile | Container image definition |
| docker-compose.yml | Multi-container orchestration |
| .env.example | Environment variables template |
| setup.sh | Automated setup script |
| run.sh | Server startup script |

### Frontend (`/frontend`)

#### Components (`/frontend/src/components`)

| Component | Purpose |
|-----------|---------|
| RecordButton.js | Animated recording button with timer |
| ChordDisplay.js | Visualize chord progression timeline |
| SongInfo.js | Display song metadata and analysis |

#### Screens (`/frontend/src/screens`)

| Screen | Purpose |
|--------|---------|
| HomeScreen.js | Main interface - recording and results |

#### Services (`/frontend/src/services`)

| Service | Purpose |
|---------|---------|
| api.js | HTTP client for backend communication |
| audioRecorder.js | Audio recording using expo-av |

#### Configuration Files

| File | Purpose |
|------|---------|
| App.js | React Native app entry point |
| app.json | Expo configuration (permissions, icons, etc.) |
| package.json | Node.js dependencies |
| babel.config.js | JavaScript transpilation config |
| .env.example | Frontend environment variables |

## Technology Stack by Layer

### Backend Stack

```
┌─────────────────────────────────┐
│     FastAPI Framework           │  Web framework
├─────────────────────────────────┤
│  Pydantic Models & Validation   │  Data layer
├─────────────────────────────────┤
│    Service Layer                │  Business logic
│  ├─ ACRCloud Service            │  Song identification
│  └─ Audio Analysis Service      │  Chord/key detection
├─────────────────────────────────┤
│    External Libraries           │
│  ├─ Essentia                    │  Audio analysis
│  ├─ NumPy/SciPy                 │  Numerical processing
│  └─ ACRCloud SDK                │  Fingerprinting
├─────────────────────────────────┤
│    Uvicorn ASGI Server          │  Server runtime
└─────────────────────────────────┘
```

### Frontend Stack

```
┌─────────────────────────────────┐
│      React Native + Expo        │  Framework
├─────────────────────────────────┤
│    React Native Paper           │  UI components
├─────────────────────────────────┤
│    Screen Layer                 │
│  └─ HomeScreen                  │  Main interface
├─────────────────────────────────┤
│    Component Layer              │
│  ├─ RecordButton                │  Recording UI
│  ├─ ChordDisplay                │  Results display
│  └─ SongInfo                    │  Metadata display
├─────────────────────────────────┤
│    Service Layer                │
│  ├─ API Client (Axios)          │  Backend communication
│  └─ Audio Recorder (expo-av)    │  Audio capture
└─────────────────────────────────┘
```

## Data Flow

```
User Interaction → HomeScreen → AudioRecorder → API Service → Backend
                      ↑                                          ↓
                      └──────────── Results ←────────────────────┘
                                                                  ↓
                                                        ┌──────────────────┐
                                                        │  ACRCloud API    │
                                                        │  Essentia Engine │
                                                        └──────────────────┘
```

## Key Dependencies

### Backend

- **FastAPI** 0.109.0 - Web framework
- **Essentia** 2.1b6 - Audio analysis
- **uvicorn** 0.27.0 - ASGI server
- **pydantic** 2.5.3 - Data validation
- **requests** 2.31.0 - HTTP client

### Frontend

- **expo** ~50.0.0 - React Native framework
- **expo-av** ~13.10.0 - Audio recording
- **react-native-paper** 5.11.0 - UI components
- **axios** 1.6.0 - HTTP client
- **@react-navigation** 6.1.9 - Navigation

## Development Workflow

```
Developer
    ↓
1. Clone repository
    ↓
2. Backend Setup
   ├─ cd backend
   ├─ ./setup.sh        (or manual setup)
   ├─ Configure .env
   └─ ./run.sh
    ↓
3. Frontend Setup
   ├─ cd frontend
   ├─ npm install
   ├─ Configure .env
   └─ npm start
    ↓
4. Development
   ├─ Edit code
   ├─ Test changes
   └─ Commit
    ↓
5. Deployment
   ├─ Backend: Docker
   └─ Frontend: Expo build
```

## API Flow

```
POST /api/analyze
    ↓
Request Validation (Pydantic)
    ↓
Audio Decoding (base64 → bytes)
    ↓
Parallel Processing:
    ├─→ ACRCloud Service → Song Metadata
    └─→ Audio Analysis Service → Chords/Key/BPM
    ↓
Combine Results
    ↓
Response (JSON)
    ↓
Frontend Display
```

## File Size Reference

| Directory | Approx. Lines of Code |
|-----------|----------------------|
| Backend Core | ~800 lines |
| Backend Services | ~600 lines |
| Frontend Components | ~700 lines |
| Frontend Services | ~300 lines |
| Documentation | ~3000 lines |
| **Total** | **~5400 lines** |

## Next Steps for Development

1. **Testing**
   - Add unit tests for backend services
   - Add component tests for frontend
   - Integration tests for API

2. **Features**
   - User authentication
   - History/favorites
   - Social sharing
   - Real-time analysis

3. **Optimization**
   - Caching layer
   - WebSocket support
   - Edge processing
   - Performance profiling

---

**Last Updated:** 2024
