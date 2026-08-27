import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
  logo: {
    fontSize: 60,
    textAlign: 'center',
    marginBottom: 20,
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: 'white',
    textAlign: 'center',
    marginBottom: 10,
  },
  card: {
    backgroundColor: '#1b1f27',
    borderRadius: 18,
    padding: 22,
    marginTop: 18,
  },
  subtitle: {
    fontSize: 16,
    color: '#bbb',
    textAlign: 'center',
    marginBottom: 20,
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
  blueButton: {
    backgroundColor: '#1976d2',
  },
  footerText: {
    color: '#666',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 20,
  },
});

export function HomeScreen({ onOpenCamera, onOpenViewer }) {
  return (
    <ScrollView style={styles.container}>
      <Text style={styles.logo}>📷</Text>
      <Text style={styles.title}>My Camera</Text>

      <View style={styles.card}>
        <Text style={styles.title}>Select Mode</Text>
        <Text style={styles.subtitle}>
          Choose how you want to use this device.
        </Text>

        <TouchableOpacity
          style={[styles.button, styles.greenButton]}
          onPress={onOpenCamera}
        >
          <Text style={styles.buttonText}>📱 Mobile Camera</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.blueButton]}
          onPress={onOpenViewer}
        >
          <Text style={styles.buttonText}>💻 Laptop Viewer</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footerText}>
        Camera access requires browser permission.
      </Text>
    </ScrollView>
  );
}
