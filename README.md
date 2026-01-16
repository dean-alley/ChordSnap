# ChordSnap 🎵

A mobile app that listens to audio, identifies songs, and displays chord progressions in real-time.

## 🆓 Works 100% Free!

**ChordSnap's core features work completely free** without any paid APIs:

✅ **Chord Detection** - Identify chord progressions
✅ **Key Detection** - Find the musical key
✅ **BPM Analysis** - Detect tempo
✅ **Real-time Analysis** - Instant results

🎵 **Song Identification is Optional** - The app works great without it! See [FREE_ALTERNATIVES.md](FREE_ALTERNATIVES.md) for details.

## 🎯 Product Overview

ChordSnap records a 10-second audio clip and analyzes the musical structure using Essentia to display:
- **Musical key** (e.g., C Major, A Minor)
- **Chord progression timeline** (e.g., C - G - Am - F)
- **BPM** (Beats Per Minute)
- **Song name and artist** (optional - requires ACRCloud or free alternatives)

## ✨ Core Features

1. **Audio Capture** - Records ~10 seconds of audio with automatic gain control
2. **Chord & Key Detection** - Analyzes audio using Essentia (100% free, no API required)
3. **BPM Detection** - Automatic tempo detection
4. **Song Identification** (Optional) - Use ACRCloud, AudD, or skip it entirely
5. **Results Display** - Clean UI showing musical analysis and optional song metadata

## 🏗️ System Architecture

```
[Mobile App (React Native)]
   ↓
[Audio Recorder] → [Preprocessing]
   ↓
[ACRCloud API] → [Song Metadata]
   ↓
[FastAPI Backend] → [Essentia Analysis] → [Chords + Key + BPM]
   ↓
[Results UI]
```

## 🧱 Tech Stack

| Component | Technology |
|-----------|-----------|
| Frontend | React Native (Expo) |
| Backend API | Python FastAPI |
| Audio Analysis | Essentia |
| Song Recognition | ACRCloud API |
| Deployment | Docker |
| Storage | Local/Optional Cloud |

## 📁 Project Structure

```
ChordSnap/
├── frontend/          # React Native mobile app
│   ├── src/
│   │   ├── components/
│   │   ├── screens/
│   │   ├── services/
│   │   └── utils/
│   ├── App.js
│   └── package.json
│
├── backend/           # Python FastAPI backend
│   ├── app/
│   │   ├── main.py
│   │   ├── routers/
│   │   ├── services/
│   │   └── models/
│   ├── requirements.txt
│   └── Dockerfile
│
└── README.md
```

## 🚀 Quick Start

### Prerequisites

- Node.js 18+
- Python 3.9+
- Docker (optional)
- ACRCloud API credentials
- Expo CLI (for React Native)

### Backend Setup

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt

# Set up environment variables
cp .env.example .env
# Edit .env with your ACRCloud credentials

# Run the server
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### Frontend Setup

```bash
cd frontend
npm install

# Start the development server
npm start
# or
expo start
```

### Docker Deployment

```bash
cd backend
docker build -t chordsnap-backend .
docker run -p 8000:8000 --env-file .env chordsnap-backend
```

## 📋 API Endpoints

### POST /api/analyze
Upload audio file for complete analysis

**Request:**
```json
{
  "audio": "base64_encoded_audio_data"
}
```

**Response:**
```json
{
  "song": {
    "title": "Let It Be",
    "artist": "The Beatles",
    "album": "Let It Be"
  },
  "analysis": {
    "key": "C Major",
    "bpm": 76,
    "chords": [
      {"time": 0.0, "chord": "C"},
      {"time": 2.5, "chord": "G"},
      {"time": 5.0, "chord": "Am"},
      {"time": 7.5, "chord": "F"}
    ]
  }
}
```

## 🔧 Configuration

### ACRCloud Setup

1. Sign up at [ACRCloud](https://www.acrcloud.com/)
2. Create a new project
3. Get your API credentials:
   - Access Key
   - Access Secret
   - Host
4. Add to `.env` file in backend directory

### Environment Variables

```env
ACRCLOUD_ACCESS_KEY=your_access_key
ACRCLOUD_ACCESS_SECRET=your_access_secret
ACRCLOUD_HOST=identify-us-west-2.acrcloud.com
BACKEND_URL=http://localhost:8000
```

## 🎨 User Flow

1. User opens app
2. Taps "Analyze Song" button
3. App records 10-second audio sample
4. Audio sent to ACRCloud → returns song metadata
5. Audio analyzed by Essentia → returns chords/key
6. Results displayed with:
   - Song title & artist
   - Musical key
   - Chord progression
7. Options to:
   - Analyze again
   - Save to history (optional)
   - Share results (optional)

## 📐 Non-Functional Requirements

- **Latency:** End-to-end < 8 seconds
- **Accuracy:** >= 85% for common genres
- **Audio Length:** 5-10 seconds
- **File Size:** < 1 MB transmission
- **Security:** Sanitized file uploads
- **Privacy:** No audio saved unless user opts in

## 🚧 Development Roadmap

### MVP (v1.0)
- [x] Audio recording
- [x] ACRCloud integration
- [x] Essentia chord detection
- [x] Basic results UI
- [x] Docker deployment

### Future Features (v2.0)
- [ ] Real-time chord overlay (Jam Mode)
- [ ] Instrument isolation
- [ ] User accounts & history
- [ ] Metronome/BPM tracker
- [ ] Chord diagram rendering
- [ ] Export to MIDI/MusicXML

## 📚 Technologies & Libraries

### Frontend
- React Native / Expo
- expo-av (audio recording)
- axios (API calls)
- react-native-paper (UI components)

### Backend
- FastAPI (web framework)
- Essentia (audio analysis)
- python-acrcloud (song recognition)
- numpy (numerical processing)
- pydantic (data validation)

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

MIT License - See LICENSE file for details

## 🙏 Acknowledgments

- ACRCloud for music recognition API
- Essentia for audio analysis library
- Music Information Retrieval community

## 📞 Support

For issues and questions, please open an issue on GitHub.

---

**Built with ❤️ for musicians and music lovers**
