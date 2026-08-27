import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
} from 'react-native';
import { Camera } from 'expo-camera';
import { usePeer } from '../hooks/usePeer';
import { DiagnosticInfo } from '../components/DiagnosticInfo';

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
  status: {
    color: '#bbb',
    fontSize: 14,
    marginBottom: 15,
    lineHeight: 22,
  },
  cameraIdBox: {
    backgroundColor: '#0b0d11',
    borderRadius: 12,
    padding: 15,
    marginVertical: 15,
    alignItems: 'center',
  },
  cameraIdLabel: {
    color: '#bbb',
    fontSize: 14,
    marginBottom: 10,
  },
  cameraId: {
    color: '#00e676',
    fontSize: 36,
    fontWeight: 'bold',
    letterSpacing: 5,
    marginVertical: 10,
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
  cameraPreview: {
    width: '100%',
    height: 300,
    borderRadius: 15,
    marginTop: 15,
    overflow: 'hidden',
  },
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  statusSuccess: {
    color: '#00e676',
  },
  statusError: {
    color: '#ff5252',
  },
});

export function CameraScreen({ onBack }) {
  const [hasPermission, setHasPermission] = useState(null);
  const [cameraType, setCameraType] = useState('back');
  const [statusMessage, setStatusMessage] = useState('Checking camera support...');
  const cameraRef = useRef(null);
  const { peer, cameraId, isConnected, stream } = usePeer('camera');

  useEffect(() => {
    (async () => {
      const { status } = await Camera.requestCameraPermissionsAsync();
      setHasPermission(status === 'granted');

      if (status === 'granted') {
        setStatusMessage('✅ Camera permission granted. Tap "Allow Camera" to start.');
      } else {
        setStatusMessage('❌ Camera permission denied.');
      }
    })();
  }, []);

  const handleSwitchCamera = () => {
    setCameraType(cameraType === 'back' ? 'front' : 'back');
  };

  const handleTakePicture = async () => {
    if (cameraRef.current) {
      try {
        const photo = await cameraRef.current.takePictureAsync();
        setStatusMessage('✅ Photo captured!');
      } catch (error) {
        setStatusMessage('❌ Failed to capture photo');
      }
    }
  };

  if (hasPermission === null) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#16a34a" />
        <Text style={{ color: 'white', marginTop: 10 }}>Checking permissions...</Text>
      </View>
    );
  }

  if (hasPermission === false) {
    return (
      <View style={styles.container}>
        <View style={styles.card}>
          <Text style={styles.title}>📱 Mobile Camera</Text>
          <Text style={[styles.status, styles.statusError]}>
            Camera permission denied. Please enable camera access in settings.
          </Text>
          <TouchableOpacity
            style={[styles.button, styles.grayButton]}
            onPress={onBack}
          >
            <Text style={styles.buttonText}>← Back</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      <View style={styles.card}>
        <Text style={styles.title}>📱 Mobile Camera</Text>
        <Text style={styles.status}>{statusMessage}</Text>

        {cameraId && (
          <View style={styles.cameraIdBox}>
            <Text style={styles.cameraIdLabel}>Your Camera ID</Text>
            <Text style={styles.cameraId}>{cameraId}</Text>
            <Text style={styles.cameraIdLabel}>
              Enter this ID on your laptop.
            </Text>
          </View>
        )}

        <Camera
          ref={cameraRef}
          style={styles.cameraPreview}
          type={cameraType === 'back' ? Camera.Constants.Type.back : Camera.Constants.Type.front}
        />

        <TouchableOpacity
          style={[styles.button, styles.greenButton]}
          onPress={handleTakePicture}
        >
          <Text style={styles.buttonText}>📷 Capture</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.grayButton]}
          onPress={handleSwitchCamera}
        >
          <Text style={styles.buttonText}>🔄 Switch Camera</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.redButton]}
          onPress={onBack}
        >
          <Text style={styles.buttonText}>⛔ Stop Camera</Text>
        </TouchableOpacity>

        <DiagnosticInfo />
      </View>
    </ScrollView>
  );
}
