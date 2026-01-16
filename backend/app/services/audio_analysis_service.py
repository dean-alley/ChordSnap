"""
Audio analysis service using Essentia for chord and key detection
"""
import numpy as np
import essentia
import essentia.standard as es
from typing import List, Tuple, Optional
from ..models.schemas import AudioAnalysis, ChordSegment
import tempfile
import os


class AudioAnalysisService:
    """Service for analyzing audio using Essentia"""

    def __init__(self):
        self.sample_rate = 44100
        self.hop_size = 2048
        self.frame_size = 4096

    def _load_audio(self, audio_data: bytes) -> np.ndarray:
        """
        Load audio from bytes

        Args:
            audio_data: Raw audio bytes

        Returns:
            Audio signal as numpy array
        """
        # Write to temporary file
        with tempfile.NamedTemporaryFile(suffix='.wav', delete=False) as temp_file:
            temp_path = temp_file.name
            temp_file.write(audio_data)

        try:
            # Load audio with Essentia
            loader = es.MonoLoader(filename=temp_path, sampleRate=self.sample_rate)
            audio = loader()
            return audio
        finally:
            # Clean up temp file
            if os.path.exists(temp_path):
                os.remove(temp_path)

    def detect_key(self, audio: np.ndarray) -> Tuple[str, float]:
        """
        Detect musical key of audio

        Args:
            audio: Audio signal

        Returns:
            Tuple of (key_name, confidence)
        """
        try:
            # Use Key detector from Essentia
            key_detector = es.Key()
            key, scale, strength = key_detector(audio)

            # Format key name
            key_name = f"{key} {scale.capitalize()}"

            return key_name, strength
        except Exception as e:
            print(f"Key detection error: {e}")
            return "Unknown", 0.0

    def detect_chords(self, audio: np.ndarray) -> List[ChordSegment]:
        """
        Detect chord progression in audio

        Args:
            audio: Audio signal

        Returns:
            List of ChordSegment objects
        """
        try:
            # Compute HPCP (Harmonic Pitch Class Profile)
            spectrum = es.Spectrum()
            spectral_peaks = es.SpectralPeaks()
            hpcp = es.HPCP()

            # Frame-based processing
            hpcp_features = []
            for frame in es.FrameGenerator(audio, frameSize=self.frame_size, hopSize=self.hop_size):
                spec = spectrum(frame)
                freqs, mags = spectral_peaks(spec)
                hpcp_frame = hpcp(freqs, mags)
                hpcp_features.append(hpcp_frame)

            # Chord detection
            chord_detector = es.ChordsDetection()
            chords, strengths = chord_detector(np.array(hpcp_features).T)

            # Convert to time-based chord segments
            chord_segments = []
            current_chord = None
            chord_start_time = 0.0

            for i, chord in enumerate(chords):
                time = (i * self.hop_size) / float(self.sample_rate)

                # Only add when chord changes
                if chord != current_chord:
                    if current_chord is not None and current_chord != 'N':
                        chord_segments.append(
                            ChordSegment(
                                time=chord_start_time,
                                chord=current_chord
                            )
                        )
                    current_chord = chord
                    chord_start_time = time

            # Add final chord
            if current_chord and current_chord != 'N':
                chord_segments.append(
                    ChordSegment(
                        time=chord_start_time,
                        chord=current_chord
                    )
                )

            return chord_segments if chord_segments else [
                ChordSegment(time=0.0, chord="No chords detected")
            ]

        except Exception as e:
            print(f"Chord detection error: {e}")
            return [ChordSegment(time=0.0, chord="Detection failed")]

    def detect_bpm(self, audio: np.ndarray) -> Optional[float]:
        """
        Detect BPM (tempo) of audio

        Args:
            audio: Audio signal

        Returns:
            BPM value or None
        """
        try:
            # Use RhythmExtractor2013 for BPM detection
            rhythm_extractor = es.RhythmExtractor2013(method="multifeature")
            bpm, beats, beats_confidence, _, beats_intervals = rhythm_extractor(audio)

            return float(bpm) if bpm > 0 else None
        except Exception as e:
            print(f"BPM detection error: {e}")
            return None

    def analyze(self, audio_data: bytes) -> AudioAnalysis:
        """
        Complete audio analysis

        Args:
            audio_data: Raw audio bytes

        Returns:
            AudioAnalysis object with all detected features
        """
        # Load audio
        audio = self._load_audio(audio_data)

        # Detect key
        key, key_confidence = self.detect_key(audio)

        # Detect chords
        chords = self.detect_chords(audio)

        # Detect BPM
        bpm = self.detect_bpm(audio)

        return AudioAnalysis(
            key=key,
            bpm=bpm,
            chords=chords,
            confidence=key_confidence
        )


# Global service instance
audio_analysis_service = AudioAnalysisService()
