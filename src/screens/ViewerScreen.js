import React, { useState, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { usePeer } from '../hooks/usePeer';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },
  card: {
    backgroundColor: '#1b1f27',
    borderRadius: 18,
    padding: 22,
    marginTop: 18,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: 'white',
    marginBottom: 10,
  },
  subtitle: {
    color: '#bbb',
    fontSize: 14,
    marginBottom: 15,
  },
  input: {
    width: '100%',
    padding: 15,
    fontSize: 20,
    textAlign: 'center',
    borderRadius: 10,
    backgroundColor: '#111',
    color: 'white',
    borderWidth: 1,
    borderColor: '#555',
    marginBottom: 15,
  },
  button: {
    width: '100%',
    borderRadius: 12,
    padding: 15,
    marginVertical: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonText: {
    color: 'white',
    fontSize: 17,
    fontWeight: 'bold',
  },
  greenButton: {
    backgroundColor: '#16a34a',
  },
  redButton: {
    backgroundColor: '#dc2626',
  },
  grayButton: {
    backgroundColor: '#4b5563',
  },
  status: {
    color: '#bbb',
    fontSize: 14,
    marginVertical: 10,
    lineHeight: 22,
  },
  statusSuccess: {
    color: '#00e676',
  },
  statusError: {
    color: '#ff5252',
  },
  videoContainer: {
    width: '100%',
    height: 300,
    backgroundColor: '#000',
    borderRadius: 15,
    marginVertical: 15,
    justifyContent: 'center',
    alignItems: 'center',
  },
  videoPlaceholder: {
    color: '#666',
    fontSize: 14,
  },
});

export function ViewerScreen({ onBack }) {
  const [remoteId, setRemoteId] = useState('');
  const [connecting, setConnecting] = useState(false);
  const { connectToCamera, disconnectFromCamera, isConnected, statusMessage } = usePeer('viewer');

  const handleConnect = async () => {
    if (!/^[0-9]{6}$/.test(remoteId)) {
      alert('Enter a valid 6-digit Camera ID');
      return;
    }

    setConnecting(true);
    await connectToCamera(remoteId);
    setConnecting(false);
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>💻 Laptop Viewer</Text>
        <Text style={styles.subtitle}>
          Enter the Camera ID from your mobile.
        </Text>

        <TextInput
          style={styles.input}
          placeholder="6-Digit Camera ID"
          placeholderTextColor="#666"
          value={remoteId}
          onChangeText={setRemoteId}
          maxLength={6}
          keyboardType="numeric"
          editable={!isConnected}
        />

        {connecting && (
          <View style={{ alignItems: 'center', marginVertical: 10 }}>
            <ActivityIndicator size="large" color="#16a34a" />
            <Text style={styles.subtitle}>Connecting...</Text>
          </View>
        )}

        <TouchableOpacity
          style={[styles.button, styles.greenButton]}
          onPress={handleConnect}
          disabled={isConnected || connecting}
        >
          <Text style={styles.buttonText}>🔗 {isConnected ? 'Connected' : 'Connect'}</Text>
        </TouchableOpacity>

        <Text style={[styles.status, isConnected ? styles.statusSuccess : null]}>
          {statusMessage || 'Ready to connect.'}
        </Text>

        <View style={styles.videoContainer}>
          <Text style={styles.videoPlaceholder}>
            {isConnected ? '📹 Live Stream' : 'Waiting for connection...'}
          </Text>
        </View>

        {isConnected && (
          <TouchableOpacity
            style={[styles.button, styles.redButton]}
            onPress={() => {
              disconnectFromCamera();
              setRemoteId('');
            }}
          >
            <Text style={styles.buttonText}>⛔ Disconnect</Text>
          </TouchableOpacity>
        )}

        <TouchableOpacity
          style={[styles.button, styles.grayButton]}
          onPress={onBack}
        >
          <Text style={styles.buttonText}>← Back</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}
