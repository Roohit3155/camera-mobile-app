import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  SafeAreaView,
  ActivityIndicator,
} from 'react-native';
import { CameraScreen } from './screens/CameraScreen';
import { ViewerScreen } from './screens/ViewerScreen';
import { HomeScreen } from './screens/HomeScreen';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0f1115',
  },
  safeArea: {
    flex: 1,
    backgroundColor: '#0f1115',
  },
});

export default function App() {
  const [screen, setScreen] = useState('home'); // home, camera, viewer

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.container}>
        {screen === 'home' && (
          <HomeScreen
            onOpenCamera={() => setScreen('camera')}
            onOpenViewer={() => setScreen('viewer')}
          />
        )}
        {screen === 'camera' && (
          <CameraScreen onBack={() => setScreen('home')} />
        )}
        {screen === 'viewer' && (
          <ViewerScreen onBack={() => setScreen('home')} />
        )}
      </View>
    </SafeAreaView>
  );
}
