export default {
  expo: {
    name: 'Camera Mobile App',
    slug: 'camera-mobile-app',
    version: '1.0.0',
    orientation: 'portrait',
    icon: './assets/icon.png',
    splash: {
      image: './assets/splash.png',
      resizeMode: 'contain',
      backgroundColor: '#0f1115',
    },
    updates: {
      fallbackToCacheTimeout: 0,
    },
    assetBundlePatterns: ['**/*'],
    ios: {
      supportsTabletMode: true,
      infoPlist: {
        NSCameraUsageDescription: 'This app needs access to your camera to stream video.',
        NSMicrophoneUsageDescription: 'This app needs access to your microphone for video calls.',
      },
    },
    android: {
      adaptiveIcon: {
        foregroundImage: './assets/adaptive-icon.png',
        backgroundColor: '#0f1115',
      },
      permissions: ['CAMERA', 'RECORD_AUDIO'],
    },
    web: {
      favicon: './assets/favicon.png',
    },
    plugins: [
      [
        'expo-camera',
        {
          cameraPermission: 'Allow Camera Mobile App to access your camera.',
        },
      ],
    ],
  },
};
