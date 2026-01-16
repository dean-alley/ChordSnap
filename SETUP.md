# ChordSnap Setup Guide

Complete step-by-step guide to set up and run ChordSnap locally.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** 18+ ([Download](https://nodejs.org/))
- **Python** 3.9+ ([Download](https://www.python.org/downloads/))
- **Git** ([Download](https://git-scm.com/downloads))
- **Expo CLI** (install with `npm install -g expo-cli`)

### Optional (for song identification only)
- **ACRCloud Account** ([Sign up](https://www.acrcloud.com/)) - **Paid after trial**
- **OR AudD Account** ([Sign up](https://audd.io/)) - **200 free/day**
- **OR Skip song ID** - App works great without it! See [FREE_ALTERNATIVES.md](FREE_ALTERNATIVES.md)

### Optional (for development)
- **Docker** ([Download](https://www.docker.com/get-started)) - For containerized deployment
- **Android Studio** or **Xcode** - For mobile development

---

## Step 1: Clone the Repository

```bash
git clone https://github.com/yourusername/ChordSnap.git
cd ChordSnap
```

---

## Step 2: Backend Setup

### 2.1 Navigate to Backend Directory

```bash
cd backend
```

### 2.2 Create Virtual Environment

**Linux/macOS:**
```bash
python3 -m venv venv
source venv/bin/activate
```

**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```

### 2.3 Install Dependencies

```bash
pip install -r requirements.txt
```

**Note:** Installing Essentia may take some time as it builds from source.

### 2.4 Configure Environment Variables

```bash
cp .env.example .env
```

**🆓 For FREE usage (no song identification):**

Just use the default `.env` file - no changes needed! ACRCloud is already commented out.

**🎵 For song identification (optional):**

See [FREE_ALTERNATIVES.md](FREE_ALTERNATIVES.md) for options:
- **AudD** - 200 free API calls/day
- **ACRCloud** - Paid after trial

Edit `.env` file to enable song identification:

```env
# Option 1: ACRCloud (paid after trial)
ACRCLOUD_ACCESS_KEY=your_access_key_here
ACRCLOUD_ACCESS_SECRET=your_access_secret_here
ACRCLOUD_HOST=identify-us-west-2.acrcloud.com

# Option 2: AudD (200 free/day)
AUDD_API_TOKEN=your_audd_token_here
```

#### Getting ACRCloud Credentials (Optional):

1. Sign up at [ACRCloud](https://www.acrcloud.com/)
2. Create a new project (Audio & Video Recognition)
3. Navigate to your project dashboard
4. Copy the following credentials:
   - Access Key
   - Access Secret
   - Host (usually `identify-us-west-2.acrcloud.com`)

### 2.5 Run the Backend Server

```bash
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

The backend should now be running at `http://localhost:8000`

#### Verify Backend:

Visit `http://localhost:8000/docs` to see the interactive API documentation.

---

## Step 3: Frontend Setup

### 3.1 Open New Terminal and Navigate to Frontend

```bash
cd frontend
```

### 3.2 Install Dependencies

```bash
npm install
```

### 3.3 Configure Environment

```bash
cp .env.example .env
```

Edit `.env` file (if your backend is running on a different host):

```env
EXPO_PUBLIC_API_URL=http://localhost:8000
```

**Important:** If testing on a physical device, replace `localhost` with your computer's IP address:

```env
EXPO_PUBLIC_API_URL=http://192.168.1.XXX:8000
```

### 3.4 Run the Frontend

```bash
npm start
```

This will start the Expo development server. You'll see a QR code in the terminal.

### 3.5 Run on Device/Emulator

**Option 1: Physical Device (Recommended for audio recording)**

1. Install **Expo Go** app from App Store (iOS) or Google Play (Android)
2. Scan the QR code with your phone
3. The app will load on your device

**Option 2: Emulator**

Press `a` for Android emulator or `i` for iOS simulator (macOS only)

**Option 3: Web**

Press `w` to open in web browser (limited audio support)

---

## Step 4: Testing the App

1. Open the app on your device
2. Tap the microphone button to start recording
3. Play a song for 5-10 seconds
4. Tap the stop button
5. Wait for analysis results

The app will display:
- Song title and artist
- Musical key
- Chord progression
- BPM

---

## Docker Deployment (Alternative)

### Backend with Docker

```bash
cd backend

# Build image
docker build -t chordsnap-backend .

# Run container
docker run -p 8000:8000 --env-file .env chordsnap-backend
```

### Using Docker Compose

```bash
cd backend
docker-compose up -d
```

To stop:
```bash
docker-compose down
```

---

## Troubleshooting

### Backend Issues

**Problem:** `ModuleNotFoundError: No module named 'essentia'`

**Solution:**
```bash
pip install essentia==2.1b6.dev1110
```

**Problem:** ACRCloud returns "No matches found"

**Solution:**
- Ensure you have valid ACRCloud credentials
- Check that audio is clear and audible
- Try with a well-known popular song
- Verify network connection

### Frontend Issues

**Problem:** Cannot connect to backend

**Solution:**
- Verify backend is running on `http://localhost:8000`
- If using physical device, use computer's IP address instead of `localhost`
- Check that both devices are on the same network
- Disable firewall temporarily for testing

**Problem:** Microphone permission denied

**Solution:**
- Grant microphone permissions in device settings
- Restart the Expo app
- Reinstall if necessary

**Problem:** Metro bundler error

**Solution:**
```bash
# Clear cache
expo start -c

# Or
npm start -- --reset-cache
```

### Finding Your Computer's IP Address

**Linux/macOS:**
```bash
ifconfig | grep "inet "
```

**Windows:**
```bash
ipconfig
```

Look for your local network IP (usually starts with `192.168.x.x`)

---

## Development Tips

### Backend Development

- Use `--reload` flag with uvicorn for auto-reload
- API docs available at `/docs` (Swagger UI)
- Alternative docs at `/redoc` (ReDoc)
- Monitor logs for debugging

### Frontend Development

- Shake device to open developer menu
- Enable Remote JS Debugging for advanced debugging
- Use React Native Debugger for better development experience
- Check console logs in browser (if using web) or terminal

### Testing with Sample Audio

Place test audio files in a `samples/` directory and use the `/api/analyze-file` endpoint:

```bash
curl -X POST http://localhost:8000/api/analyze-file \
  -F "file=@samples/test.wav"
```

---

## Next Steps

1. **Configure Production Environment:**
   - Set up proper environment variables
   - Configure HTTPS
   - Set up database for storing history (optional)

2. **Deploy Backend:**
   - Heroku, AWS, DigitalOcean, or Fly.io
   - Ensure environment variables are set
   - Use production-ready server (Gunicorn + Uvicorn)

3. **Build Mobile App:**
   ```bash
   # Build for Android
   expo build:android

   # Build for iOS (macOS only)
   expo build:ios
   ```

4. **Customize and Extend:**
   - Add user authentication
   - Implement history/favorites
   - Add social sharing
   - Integrate with music streaming services

---

## Support

For issues and questions:
- Check the [troubleshooting section](#troubleshooting)
- Review backend logs
- Open an issue on GitHub

---

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [FastAPI Documentation](https://fastapi.tiangolo.com/)
- [Essentia Documentation](https://essentia.upf.edu/documentation/)
- [ACRCloud API Docs](https://www.acrcloud.com/docs/)
- [React Native Paper](https://callstack.github.io/react-native-paper/)

---

**Happy Coding! 🎵**
