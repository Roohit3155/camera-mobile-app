import { useState, useEffect, useRef } from 'react';
import Peer from 'peerjs';

export function usePeer(mode) {
  const [peer, setPeer] = useState(null);
  const [cameraId, setCameraId] = useState(null);
  const [isConnected, setIsConnected] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [stream, setStream] = useState(null);
  const callRef = useRef(null);
  const connectionRef = useRef(null);

  useEffect(() => {
    if (mode === 'camera') {
      initializeCameraPeer();
    } else if (mode === 'viewer') {
      // Lazy initialization for viewer
    }

    return () => {
      if (peer && !peer.destroyed) {
        peer.destroy();
      }
    };
  }, [mode]);

  const initializeCameraPeer = () => {
    const newPeer = new Peer();

    newPeer.on('open', (id) => {
      setCameraId(id);
      setStatusMessage('✅ Camera ID generated. Ready for connections.');
    });

    newPeer.on('connection', (connection) => {
      connectionRef.current = connection;

      connection.on('open', () => {
        connection.on('data', (data) => {
          if (data && data.type === 'REQUEST_CAMERA') {
            if (!stream) {
              connection.send({ type: 'CAMERA_OFF' });
              return;
            }

            // Handle video call
            if (callRef.current) {
              callRef.current.close();
            }

            // Note: In a real implementation, you'd use react-native-webrtc
            // for actual video streaming
            setIsConnected(true);
            setStatusMessage('🟢 Laptop connected. Camera is LIVE.');
          }
        });
      });
    });

    newPeer.on('error', (error) => {
      console.error('Peer error:', error);
      setStatusMessage(`❌ Error: ${error.type}`);
    });

    setPeer(newPeer);
  };

  const connectToCamera = (remoteId) => {
    return new Promise((resolve) => {
      if (peer && !peer.destroyed) {
        peer.destroy();
      }

      const newPeer = new Peer();

      newPeer.on('open', () => {
        const connection = newPeer.connect(remoteId);
        connectionRef.current = connection;

        connection.on('open', () => {
          setStatusMessage('📱 Mobile found. Requesting camera...');
          connection.send({ type: 'REQUEST_CAMERA' });
        });

        connection.on('data', (data) => {
          if (data && data.type === 'CAMERA_OFF') {
            setStatusMessage('❌ Camera is OFF on the mobile.');
          }
        });
      });

      newPeer.on('call', (incomingCall) => {
        callRef.current = incomingCall;
        incomingCall.answer();

        incomingCall.on('stream', (remoteStream) => {
          setStream(remoteStream);
          setIsConnected(true);
          setStatusMessage('🟢 Camera is LIVE.');
        });

        incomingCall.on('close', () => {
          setIsConnected(false);
          setStatusMessage('🔴 Camera connection closed.');
        });
      });

      newPeer.on('error', (error) => {
        console.error('Peer error:', error);
        if (error.type === 'peer-unavailable') {
          setStatusMessage('❌ Camera ID not found. Make sure the mobile page is open.');
        } else {
          setStatusMessage(`❌ Connection error: ${error.type}`);
        }
        resolve();
      });

      setPeer(newPeer);
      resolve();
    });
  };

  const disconnectFromCamera = () => {
    if (callRef.current) {
      callRef.current.close();
      callRef.current = null;
    }
    if (connectionRef.current) {
      connectionRef.current.close();
      connectionRef.current = null;
    }
    setIsConnected(false);
    setStatusMessage('Disconnected.');
  };

  return {
    peer,
    cameraId,
    isConnected,
    statusMessage,
    stream,
    connectToCamera,
    disconnectFromCamera,
  };
}
