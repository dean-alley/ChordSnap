/**
 * Home screen - main recording and analysis interface
 */
import React, { useState } from 'react';
import {
  View,
  StyleSheet,
  ScrollView,
  Alert,
  ActivityIndicator,
} from 'react-native';
import { Text, Button, Snackbar } from 'react-native-paper';
import RecordButton from '../components/RecordButton';
import SongInfo from '../components/SongInfo';
import ChordDisplay from '../components/ChordDisplay';
import audioRecorder from '../services/audioRecorder';
import { analyzeAudio } from '../services/api';

const HomeScreen = () => {
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [result, setResult] = useState(null);
  const [error, setError] = useState(null);
  const [snackbarVisible, setSnackbarVisible] = useState(false);

  const handleStartRecording = async () => {
    try {
      await audioRecorder.startRecording();
    } catch (error) {
      console.error('Recording error:', error);
      Alert.alert(
        'Recording Failed',
        'Could not start recording. Please check microphone permissions.',
        [{ text: 'OK' }]
      );
    }
  };

  const handleStopRecording = async () => {
    try {
      setIsAnalyzing(true);
      setError(null);

      // Stop recording and get file URI
      const audioUri = await audioRecorder.stopRecording();

      if (!audioUri) {
        throw new Error('No audio recorded');
      }

      // Analyze audio
      const analysisResult = await analyzeAudio(audioUri);

      if (analysisResult.success) {
        setResult(analysisResult);
        setSnackbarVisible(true);
      } else {
        throw new Error(analysisResult.error || 'Analysis failed');
      }
    } catch (error) {
      console.error('Analysis error:', error);
      setError(error.message);
      Alert.alert(
        'Analysis Failed',
        error.message || 'Could not analyze audio. Please try again.',
        [{ text: 'OK' }]
      );
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleReset = () => {
    setResult(null);
    setError(null);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.title}>ChordSnap</Text>
          <Text style={styles.subtitle}>
            Discover songs and chord progressions
          </Text>
        </View>

        {/* Recording Button */}
        {!result && !isAnalyzing && (
          <View style={styles.recordSection}>
            <RecordButton
              onStartRecording={handleStartRecording}
              onStopRecording={handleStopRecording}
              maxDuration={10}
            />
            <Text style={styles.helpText}>
              Record 5-10 seconds of a song to identify it and analyze the chord
              progression
            </Text>
          </View>
        )}

        {/* Loading State */}
        {isAnalyzing && (
          <View style={styles.loadingContainer}>
            <ActivityIndicator size="large" color="#6200ee" />
            <Text style={styles.loadingText}>Analyzing audio...</Text>
            <Text style={styles.loadingSubtext}>
              Identifying song and detecting chords
            </Text>
          </View>
        )}

        {/* Results */}
        {result && !isAnalyzing && (
          <View style={styles.resultsContainer}>
            <SongInfo song={result.song} analysis={result.analysis} />
            {result.analysis?.chords && (
              <ChordDisplay chords={result.analysis.chords} />
            )}

            {/* Action Buttons */}
            <View style={styles.actionButtons}>
              <Button
                mode="contained"
                onPress={handleReset}
                style={styles.button}
                icon="refresh"
              >
                Analyze Another Song
              </Button>
            </View>

            {result.message && (
              <Text style={styles.messageText}>{result.message}</Text>
            )}
          </View>
        )}
      </ScrollView>

      {/* Snackbar for success */}
      <Snackbar
        visible={snackbarVisible}
        onDismiss={() => setSnackbarVisible(false)}
        duration={3000}
        action={{
          label: 'OK',
          onPress: () => setSnackbarVisible(false),
        }}
      >
        Analysis complete!
      </Snackbar>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  scrollContent: {
    flexGrow: 1,
    padding: 16,
  },
  header: {
    alignItems: 'center',
    paddingVertical: 24,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  subtitle: {
    fontSize: 16,
    color: '#666',
    marginTop: 8,
  },
  recordSection: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    minHeight: 300,
  },
  helpText: {
    marginTop: 24,
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    paddingHorizontal: 32,
    lineHeight: 20,
  },
  loadingContainer: {
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
    minHeight: 300,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  loadingSubtext: {
    marginTop: 8,
    fontSize: 14,
    color: '#666',
  },
  resultsContainer: {
    paddingBottom: 24,
  },
  actionButtons: {
    marginTop: 16,
  },
  button: {
    marginVertical: 8,
  },
  messageText: {
    marginTop: 12,
    fontSize: 14,
    color: '#666',
    textAlign: 'center',
    fontStyle: 'italic',
  },
});

export default HomeScreen;
