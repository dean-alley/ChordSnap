/**
 * ChordSnap Mobile App
 * Main application entry point
 */
import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider as PaperProvider } from 'react-native-paper';
import HomeScreen from './src/screens/HomeScreen';

const theme = {
  colors: {
    primary: '#6200ee',
    accent: '#03dac4',
    background: '#f5f5f5',
    surface: '#ffffff',
    text: '#000000',
    error: '#b00020',
    disabled: '#00000061',
    placeholder: '#00000061',
    backdrop: '#00000050',
  },
};

export default function App() {
  return (
    <SafeAreaProvider>
      <PaperProvider theme={theme}>
        <StatusBar style="auto" />
        <HomeScreen />
      </PaperProvider>
    </SafeAreaProvider>
  );
}
