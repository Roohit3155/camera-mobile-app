# Camera Mobile App

A React Native mobile application for peer-to-peer camera streaming using PeerJS.

## Features

✨ **Real-time Camera Streaming**
- Stream your device camera to another device
- Receive camera streams from remote devices
- Peer-to-peer connection via PeerJS

📱 **Dual Mode**
- **Camera Mode**: Share your device camera with a unique 6-digit ID
- **Viewer Mode**: Connect to a remote camera using its ID

🎥 **Camera Controls**
- Switch between front and back cameras
- Capture photos
- Real-time diagnostics

🔐 **Secure**
- Encrypted peer-to-peer connections
- Unique session IDs for each connection

## Setup & Installation

### Prerequisites
- Node.js (v14+)
- npm or yarn
- Expo CLI: `npm install -g expo-cli`
- iOS/Android development environment

### Installation

```bash
# Clone the repository
git clone https://github.com/Roohit3155/camera-mobile-app.git
cd camera-mobile-app

# Install dependencies
npm install
# or
yarn install
```

## Running the App

### With Expo

```bash
# Start the Expo development server
npm start

# Scan the QR code with Expo Go app on your device
# Or press 'i' for iOS simulator or 'a' for Android emulator
```

### On Physical Device

1. Download Expo Go from App Store (iOS) or Google Play (Android)
2. Run `npm start`
3. Scan the QR code with Expo Go

### Native Development

```bash
# For iOS
npm run ios

# For Android
npm run android
```

## Usage

### As Camera Provider

1. Open the app
2. Tap **"📱 Mobile Camera"**
3. Grant camera permissions
4. Your 6-digit Camera ID will be displayed
5. Share this ID with the viewer

### As Viewer

1. Open the app on a different device
2. Tap **"💻 Laptop Viewer"**
3. Enter the 6-digit Camera ID from the provider
4. Tap **"🔗 Connect"**
5. Start viewing the live camera stream

## Project Structure

```
camera-mobile-app/
├── src/
│   ├── App.js              # Main app component
│   ├── screens/
│   │   ├── HomeScreen.js   # Home/mode selection screen
│   │   ├── CameraScreen.js # Camera provider screen
│   │   └── ViewerScreen.js # Camera viewer screen
│   ├── hooks/
│   │   └── usePeer.js      # PeerJS connection hook
│   └── components/
│       └── DiagnosticInfo.js # Diagnostic information
├── index.js                # App entry point
├── app.json                # Expo configuration
├── package.json            # Dependencies
└── README.md               # This file
```

## Dependencies

- **react-native**: Mobile app framework
- **expo**: Managed React Native development platform
- **expo-camera**: Camera access
- **peerjs**: Peer-to-peer connections
- **react-native-webrtc**: WebRTC support

## Configuration

Edit `app.json` to customize:
- App name and description
- Icon and splash screen
- Platform-specific settings

## Troubleshooting

### Camera Permission Issues
- Make sure you've granted camera permissions in app settings
- On Android, check runtime permissions
- On iOS, check Privacy settings

### Connection Issues
- Ensure both devices are on the same network or have internet
- Make sure PeerJS signaling server is accessible
- Check if firewall is blocking WebRTC

### Performance
- Close other apps to free up resources
- Reduce camera resolution if needed
- Check network connection quality

## Building for Production

### iOS
```bash
exp build:ios
```

### Android
```bash
exp build:android
```

## Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## License

MIT License - see LICENSE file for details

## Support

For issues and questions, please open an issue on GitHub.

## Author

Roohit3155 (https://github.com/Roohit3155)
