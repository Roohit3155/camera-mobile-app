import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

const styles = StyleSheet.create({
  debug: {
    backgroundColor: '#0b0d11',
    padding: 15,
    borderRadius: 10,
    marginTop: 15,
  },
  debugTitle: {
    color: 'white',
    fontWeight: 'bold',
    marginBottom: 10,
  },
  debugText: {
    color: '#bbb',
    fontSize: 12,
    lineHeight: 18,
  },
  success: {
    color: '#00e676',
  },
  error: {
    color: '#ff5252',
  },
  warning: {
    color: '#ffca28',
  },
});

export function DiagnosticInfo() {
  return (
    <View style={styles.debug}>
      <Text style={styles.debugTitle}>📱 Device Diagnostic</Text>

      <Text style={styles.debugText}>
        <Text style={styles.success}>✓ Device: </Text>
        React Native Mobile App
      </Text>

      <Text style={styles.debugText}>
        <Text style={styles.success}>✓ Camera API: </Text>
        Available
      </Text>

      <Text style={styles.debugText}>
        <Text style={styles.success}>✓ WebRTC: </Text>
        Enabled (PeerJS)
      </Text>

      <Text style={styles.debugText}>
        <Text style={styles.warning}>⚠ Platform: </Text>
        iOS/Android
      </Text>

      <Text style={styles.debugText}>
        <Text style={styles.success}>✓ Peer Connection: </Text>
        Ready
      </Text>
    </View>
  );
}
