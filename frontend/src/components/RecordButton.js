/**
 * Recording button component with animated visual feedback
 */
import React, { useState, useEffect } from 'react';
import { View, StyleSheet, Animated, TouchableOpacity } from 'react-native';
import { IconButton, Text } from 'react-native-paper';

const RecordButton = ({ onStartRecording, onStopRecording, maxDuration = 10 }) => {
  const [isRecording, setIsRecording] = useState(false);
  const [duration, setDuration] = useState(0);
  const [pulseAnim] = useState(new Animated.Value(1));

  useEffect(() => {
    let interval;

    if (isRecording) {
      // Start pulse animation
      Animated.loop(
        Animated.sequence([
          Animated.timing(pulseAnim, {
            toValue: 1.2,
            duration: 500,
            useNativeDriver: true,
          }),
          Animated.timing(pulseAnim, {
            toValue: 1,
            duration: 500,
            useNativeDriver: true,
          }),
        ])
      ).start();

      // Start duration counter
      interval = setInterval(() => {
        setDuration((prev) => {
          const newDuration = prev + 0.1;

          // Auto-stop at max duration
          if (newDuration >= maxDuration) {
            handleStopRecording();
            return maxDuration;
          }

          return newDuration;
        });
      }, 100);
    } else {
      pulseAnim.setValue(1);
      setDuration(0);
    }

    return () => {
      if (interval) clearInterval(interval);
    };
  }, [isRecording]);

  const handleStartRecording = async () => {
    setIsRecording(true);
    if (onStartRecording) {
      await onStartRecording();
    }
  };

  const handleStopRecording = async () => {
    setIsRecording(false);
    if (onStopRecording) {
      await onStopRecording();
    }
  };

  return (
    <View style={styles.container}>
      <TouchableOpacity
        onPress={isRecording ? handleStopRecording : handleStartRecording}
        activeOpacity={0.8}
      >
        <Animated.View
          style={[
            styles.recordButton,
            isRecording && styles.recordingButton,
            { transform: [{ scale: pulseAnim }] },
          ]}
        >
          <IconButton
            icon={isRecording ? 'stop' : 'microphone'}
            iconColor="#fff"
            size={48}
          />
        </Animated.View>
      </TouchableOpacity>

      {isRecording && (
        <View style={styles.timerContainer}>
          <View style={styles.recordingIndicator} />
          <Text style={styles.timerText}>
            {duration.toFixed(1)}s / {maxDuration}s
          </Text>
        </View>
      )}

      <Text style={styles.instructionText}>
        {isRecording ? 'Tap to stop recording' : 'Tap to start recording'}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  recordButton: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: '#6200ee',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.25,
    shadowRadius: 3.84,
  },
  recordingButton: {
    backgroundColor: '#d32f2f',
  },
  timerContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  recordingIndicator: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#d32f2f',
    marginRight: 8,
  },
  timerText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#333',
  },
  instructionText: {
    marginTop: 16,
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
  },
});

export default RecordButton;
