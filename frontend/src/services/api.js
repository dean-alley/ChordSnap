/**
 * API service for communicating with ChordSnap backend
 */
import axios from 'axios';
import * as FileSystem from 'expo-file-system';

// Get API URL from environment or use default
const API_URL = process.env.EXPO_PUBLIC_API_URL || 'http://localhost:8000';

// Create axios instance
const api = axios.create({
  baseURL: API_URL,
  timeout: 30000,
  headers: {
    'Content-Type': 'application/json',
  },
});

/**
 * Check backend health
 */
export const checkHealth = async () => {
  try {
    const response = await api.get('/health');
    return response.data;
  } catch (error) {
    console.error('Health check failed:', error);
    throw error;
  }
};

/**
 * Analyze audio from URI
 * @param {string} audioUri - File URI of the recorded audio
 * @returns {Promise} Analysis results
 */
export const analyzeAudio = async (audioUri) => {
  try {
    // Read file as base64
    const base64Audio = await FileSystem.readAsStringAsync(audioUri, {
      encoding: FileSystem.EncodingType.Base64,
    });

    // Send to backend
    const response = await api.post('/api/analyze', {
      audio_base64: base64Audio,
    });

    return response.data;
  } catch (error) {
    console.error('Analysis failed:', error);

    if (error.response) {
      // Server responded with error
      throw new Error(error.response.data.detail || 'Analysis failed');
    } else if (error.request) {
      // Request made but no response
      throw new Error('Cannot connect to server. Please check your connection.');
    } else {
      // Other errors
      throw new Error('An unexpected error occurred');
    }
  }
};

/**
 * Analyze audio file (alternative endpoint)
 * @param {string} audioUri - File URI of the recorded audio
 * @returns {Promise} Analysis results
 */
export const analyzeAudioFile = async (audioUri) => {
  try {
    // Create form data
    const formData = new FormData();

    // Get file info
    const fileInfo = await FileSystem.getInfoAsync(audioUri);

    formData.append('file', {
      uri: audioUri,
      type: 'audio/wav',
      name: 'recording.wav',
    });

    // Send to backend
    const response = await axios.post(`${API_URL}/api/analyze-file`, formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
      timeout: 30000,
    });

    return response.data;
  } catch (error) {
    console.error('File analysis failed:', error);
    throw error;
  }
};

export default api;
