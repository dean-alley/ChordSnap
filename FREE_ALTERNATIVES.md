# Free Alternatives for ChordSnap

**Good news!** ChordSnap works perfectly **WITHOUT** paid song identification services. You can use it for free!

## 🎯 What Works Without Payment

### ✅ Core Features (100% Free)

ChordSnap's **audio analysis features work completely free** using Essentia:

- ✅ **Musical Key Detection** (e.g., "C Major", "A Minor")
- ✅ **Chord Progression Analysis** (e.g., C - G - Am - F)
- ✅ **BPM Detection** (Beats Per Minute)
- ✅ **Confidence Scoring**
- ✅ **Real-time Analysis**

### 🎵 Song Identification (Optional)

Song identification is **completely optional**. The app works great without it!

**Without song ID, you get:**
- All chord and key analysis
- Perfect for practicing musicians
- Learning songs by ear
- Music theory analysis
- No API costs!

**With song ID, you get:**
- Song title + artist name
- Album information
- Release date
- Spotify/Apple Music links

---

## 🆓 Free Options for Song Identification

If you want song identification, here are your options:

### Option 1: No Song ID (Recommended for Free Use)

**Cost:** FREE forever
**Setup:** Just leave ACRCloud credentials empty

**How to use:**
```bash
# In backend/.env - leave these commented or empty:
# ACRCLOUD_ACCESS_KEY=
# ACRCLOUD_ACCESS_SECRET=
# ACRCLOUD_HOST=
```

**What you get:**
- Full chord/key analysis
- BPM detection
- All features except song name
- Perfect for learning music!

---

### Option 2: ACRCloud Free Tier

**Cost:** FREE trial (14 days) then paid
**API Calls:** Limited during trial
**Setup:** 5 minutes

**Pros:**
- Most accurate song recognition
- Works globally
- Fast response times
- Used by major apps (Shazam-like accuracy)

**Cons:**
- Limited free trial
- Requires payment after trial
- $49+/month for continued use

**Best for:** Testing the app or short-term use

**Setup:**
1. Sign up: https://www.acrcloud.com/
2. Create project (Music Recognition)
3. Get credentials (Access Key + Secret)
4. Add to `backend/.env`

---

### Option 3: AudD API (Free Tier Available)

**Cost:** FREE tier with limits
**API Calls:** 200 per day free
**Setup:** 2 minutes

**Pros:**
- 200 free requests per day
- No credit card required
- Good accuracy
- Lyrics available
- Returns Spotify/Apple Music links

**Cons:**
- Lower accuracy than ACRCloud
- Rate limits on free tier
- 200 songs/day might not be enough for heavy use

**Best for:** Personal use, testing, small projects

**Setup:**
1. Sign up: https://audd.io/
2. Get API token (free)
3. Use with ChordSnap (see integration below)

**Integration code:**
```python
# backend/app/services/audd_service.py
import requests
from typing import Optional
from ..models.schemas import SongMetadata

class AudDService:
    def __init__(self, api_token: str):
        self.api_token = api_token
        self.url = "https://api.audd.io/"

    def identify_song(self, audio_data: bytes) -> Optional[SongMetadata]:
        files = {'file': ('audio.wav', audio_data)}
        data = {'api_token': self.api_token, 'return': 'spotify'}

        response = requests.post(self.url, files=files, data=data)
        result = response.json()

        if result.get('status') == 'success' and result.get('result'):
            song = result['result']
            return SongMetadata(
                title=song.get('title'),
                artist=song.get('artist'),
                album=song.get('album'),
                release_date=song.get('release_date'),
                spotify_id=song.get('spotify', {}).get('id')
            )
        return None

# Add to .env
# AUDD_API_TOKEN=your_token_here
```

---

### Option 4: Manual Song Entry

**Cost:** FREE
**Setup:** None

**How it works:**
- User manually types song name after analysis
- App focuses on chord/key detection
- Save song name with analysis results

**Best for:**
- Musicians learning specific songs
- Practice sessions
- Teaching/education
- Budget-conscious users

---

### Option 5: Shazam API (Enterprise)

**Cost:** Contact for pricing
**API Calls:** Custom

**Note:** Requires Apple enterprise agreement. Not practical for individual developers.

---

## 💡 Recommended Setup by Use Case

### For Musicians/Learners (FREE)
```bash
# No song ID needed!
- Use ChordSnap for chord/key analysis
- Manually note song names if needed
- 100% free forever
```

### For Personal Projects (FREE)
```bash
# Use AudD free tier
- 200 songs/day free
- Good for personal use
- No credit card required
```

### For Apps/Commercial Use (PAID)
```bash
# Use ACRCloud paid plan
- Most accurate
- Unlimited requests
- Commercial licensing
- $49+/month
```

---

## 🔧 Configuration Guide

### Running WITHOUT Song Identification

**1. Backend `.env` file:**
```bash
# Song identification (OPTIONAL - comment out or leave empty for free use)
# ACRCLOUD_ACCESS_KEY=
# ACRCLOUD_ACCESS_SECRET=
# ACRCLOUD_HOST=

# Or completely omit these lines
```

**2. Start the backend:**
```bash
cd backend
./run.sh
```

**3. App behavior:**
- ✅ Chord analysis works
- ✅ Key detection works
- ✅ BPM detection works
- ℹ️ Song name shows as "Unknown"

---

### Running WITH AudD (200 free/day)

**1. Get API token:**
- Go to https://audd.io/
- Sign up (free, no credit card)
- Get your API token

**2. Update backend config:**

Add to `backend/app/config.py`:
```python
audd_api_token: Optional[str] = Field(None, env="AUDD_API_TOKEN")
```

**3. Add to `.env`:**
```bash
AUDD_API_TOKEN=your_token_here
```

**4. Use AudD service:**
Replace ACRCloud calls with AudD in `analyze.py`

---

### Running WITH ACRCloud (paid/trial)

**1. Get credentials:**
- Sign up: https://www.acrcloud.com/
- Create project
- Get Access Key + Secret + Host

**2. Add to `.env`:**
```bash
ACRCLOUD_ACCESS_KEY=your_access_key
ACRCLOUD_ACCESS_SECRET=your_access_secret
ACRCLOUD_HOST=identify-us-west-2.acrcloud.com
```

**3. Start backend:**
```bash
cd backend
./run.sh
```

---

## 📊 Feature Comparison

| Feature | No Song ID | AudD Free | ACRCloud Paid |
|---------|-----------|-----------|---------------|
| **Cost** | FREE | FREE | $49+/month |
| **Chord Analysis** | ✅ | ✅ | ✅ |
| **Key Detection** | ✅ | ✅ | ✅ |
| **BPM Detection** | ✅ | ✅ | ✅ |
| **Song Name** | ❌ | ✅ | ✅ |
| **Artist Info** | ❌ | ✅ | ✅ |
| **API Limits** | ∞ | 200/day | Unlimited |
| **Accuracy** | N/A | Good | Excellent |
| **Credit Card** | No | No | Yes |
| **Best For** | Learning | Personal | Commercial |

---

## 🎵 Why You Might NOT Need Song ID

Many users find that **chord and key analysis alone** is exactly what they need:

### For Musicians:
- "I already know what song I'm playing"
- "I just need the chords to practice"
- "Key detection helps me transpose"

### For Music Students:
- "Learning music theory"
- "Analyzing chord progressions"
- "Training my ear"

### For Jam Sessions:
- "Real-time chord display"
- "Quick key reference"
- "BPM for tempo matching"

---

## 🚀 Quick Start (100% Free)

**1. Skip ACRCloud setup entirely**

**2. Start backend:**
```bash
cd backend
cp .env.example .env
# Leave ACRCloud fields empty/commented
./setup.sh
./run.sh
```

**3. Start frontend:**
```bash
cd frontend
npm install
npm start
```

**4. Use the app:**
- Record audio ✅
- Get chords ✅
- Get key ✅
- Get BPM ✅
- Song name shows as "Unknown" (or you can type it in)

---

## 💰 Cost Breakdown

### Completely Free Setup:
```
Backend hosting: $0 (localhost) or $5-10/month (VPS)
Frontend: $0 (Expo dev) or $0.99 (App Store) + $25 (Google Play)
APIs: $0 (no song ID needed)

Total monthly cost: $0-10
```

### With AudD Free Tier:
```
Backend hosting: $5-10/month
Frontend: $0.99 + $25 (one-time)
APIs: $0 (200 songs/day free)

Total monthly cost: $5-10
Good for: Personal use
```

### With ACRCloud:
```
Backend hosting: $5-10/month
Frontend: $0.99 + $25 (one-time)
APIs: $49+/month

Total monthly cost: $54+
Good for: Commercial apps
```

---

## ❓ FAQ

### Q: Does the app work without ACRCloud?
**A:** Yes! All chord/key/BPM features work perfectly without it.

### Q: Can I add song names manually?
**A:** Yes! You can modify the app to let users type in song names.

### Q: Is AudD really free?
**A:** Yes, 200 API calls per day with no credit card required.

### Q: What's the best free option?
**A:** For most users: No song ID. For some: AudD free tier (200/day).

### Q: Can I switch services later?
**A:** Yes! The code is modular - just swap the service.

### Q: How accurate is Essentia for chords?
**A:** Very good (~85-90% for common genres). Better for clear recordings.

---

## 🎯 Recommendation

### Start Here (Recommended):
1. **Run ChordSnap without song identification** (100% free)
2. Try it out with your favorite songs
3. See if you really need song ID
4. If yes, try AudD free tier (200/day)
5. Only pay for ACRCloud if building a commercial app

**Remember:** The core value of ChordSnap is chord analysis, which is completely free! Song identification is just a nice-to-have feature.

---

**Questions?** Open an issue on GitHub or check the main README.md

---

Last Updated: January 2026
