/**
 * Component to display song metadata
 */
import React from 'react';
import { View, StyleSheet } from 'react-native';
import { Card, Text, Divider } from 'react-native-paper';

const SongInfo = ({ song, analysis }) => {
  if (!song && !analysis) {
    return null;
  }

  return (
    <Card style={styles.card}>
      {song && (
        <>
          <Card.Title
            title={song.title}
            subtitle={song.artist}
            titleStyle={styles.songTitle}
            subtitleStyle={styles.artistName}
          />
          <Card.Content>
            {song.album && (
              <View style={styles.infoRow}>
                <Text style={styles.label}>Album:</Text>
                <Text style={styles.value}>{song.album}</Text>
              </View>
            )}
            {song.release_date && (
              <View style={styles.infoRow}>
                <Text style={styles.label}>Released:</Text>
                <Text style={styles.value}>{song.release_date}</Text>
              </View>
            )}
          </Card.Content>

          {analysis && <Divider style={styles.divider} />}
        </>
      )}

      {analysis && (
        <Card.Content>
          <Text style={styles.sectionTitle}>Musical Analysis</Text>

          <View style={styles.analysisGrid}>
            <View style={styles.analysisItem}>
              <Text style={styles.analysisLabel}>Key</Text>
              <Text style={styles.analysisValue}>{analysis.key}</Text>
            </View>

            {analysis.bpm && (
              <View style={styles.analysisItem}>
                <Text style={styles.analysisLabel}>BPM</Text>
                <Text style={styles.analysisValue}>
                  {Math.round(analysis.bpm)}
                </Text>
              </View>
            )}

            {analysis.confidence && (
              <View style={styles.analysisItem}>
                <Text style={styles.analysisLabel}>Confidence</Text>
                <Text style={styles.analysisValue}>
                  {(analysis.confidence * 100).toFixed(0)}%
                </Text>
              </View>
            )}
          </View>
        </Card.Content>
      )}
    </Card>
  );
};

const styles = StyleSheet.create({
  card: {
    marginVertical: 8,
    elevation: 2,
  },
  songTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  artistName: {
    fontSize: 16,
    color: '#666',
    marginTop: 4,
  },
  infoRow: {
    flexDirection: 'row',
    marginVertical: 4,
  },
  label: {
    fontSize: 14,
    color: '#666',
    width: 80,
  },
  value: {
    fontSize: 14,
    color: '#333',
    flex: 1,
  },
  divider: {
    marginVertical: 12,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333',
  },
  analysisGrid: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    flexWrap: 'wrap',
  },
  analysisItem: {
    alignItems: 'center',
    minWidth: 80,
    padding: 8,
  },
  analysisLabel: {
    fontSize: 12,
    color: '#666',
    marginBottom: 4,
  },
  analysisValue: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#6200ee',
  },
});

export default SongInfo;
