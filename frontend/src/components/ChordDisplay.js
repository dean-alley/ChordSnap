/**
 * Component to display chord progression timeline
 */
import React from 'react';
import { View, StyleSheet, ScrollView } from 'react-native';
import { Card, Text, Chip } from 'react-native-paper';

const ChordDisplay = ({ chords }) => {
  if (!chords || chords.length === 0) {
    return (
      <Card style={styles.card}>
        <Card.Content>
          <Text style={styles.noChords}>No chords detected</Text>
        </Card.Content>
      </Card>
    );
  }

  return (
    <Card style={styles.card}>
      <Card.Title title="Chord Progression" titleStyle={styles.title} />
      <Card.Content>
        <ScrollView horizontal showsHorizontalScrollIndicator={false}>
          <View style={styles.chordsContainer}>
            {chords.map((chord, index) => (
              <View key={index} style={styles.chordItem}>
                <Chip
                  mode="outlined"
                  style={styles.chordChip}
                  textStyle={styles.chordText}
                >
                  {chord.chord}
                </Chip>
                <Text style={styles.timeText}>{chord.time.toFixed(1)}s</Text>
              </View>
            ))}
          </View>
        </ScrollView>

        {/* Simplified view */}
        <View style={styles.simplifiedContainer}>
          <Text style={styles.simplifiedLabel}>Progression:</Text>
          <Text style={styles.simplifiedChords}>
            {chords.map((c) => c.chord).join(' → ')}
          </Text>
        </View>
      </Card.Content>
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    elevation: 2,
  },
  title: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  chordsContainer: {
    flexDirection: 'row',
    paddingVertical: 10,
  },
  chordItem: {
    alignItems: 'center',
    marginRight: 16,
  },
  chordChip: {
    backgroundColor: '#e8eaf6',
    borderColor: '#6200ee',
    minWidth: 60,
  },
  chordText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#6200ee',
  },
  timeText: {
    marginTop: 4,
    fontSize: 12,
    color: '#666',
  },
  noChords: {
    textAlign: 'center',
    color: '#999',
    fontStyle: 'italic',
  },
  simplifiedContainer: {
    marginTop: 16,
    padding: 12,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
  },
  simplifiedLabel: {
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 4,
    color: '#333',
  },
  simplifiedChords: {
    fontSize: 16,
    color: '#6200ee',
    fontWeight: '500',
  },
});

export default ChordDisplay;
