import React, { useState, useEffect } from 'react';
import { WebView } from 'react-native-webview';
import { View, ActivityIndicator, StyleSheet, Alert } from 'react-native';
import { useNavigation } from '@react-navigation/native';

function DynamicContentScreen() {
  const [contentUrl, setContentUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const navigation = useNavigation();

  useEffect(() => {
    fetchContentUrl();
  }, []);

  const fetchContentUrl = async () => {
    try {
      // Mock: replace with real API
      //   const response = await fetch('https://api.yourapp.com/content-config');
      //   const data = await response.json();
      //   setContentUrl(data.helpCenterUrl);
      setContentUrl('https://azimmemon2002.github.io');
    } catch (error) {
      console.error('Failed to fetch content URL:', error);
      setContentUrl('https://azimmemon2002.github.io'); // Fallback
    } finally {
      setLoading(false);
    }
  };

  // JavaScript to inject into WebView for bi-directional communication
  const injectedJavaScript = `
    (function() {
      // Listen for link clicks with custom data attributes
      document.addEventListener('click', function(event) {
        const target = event.target.closest('[data-native-action]');
        if (target) {
          event.preventDefault();
          const action = target.getAttribute('data-native-action');
          const params = target.getAttribute('data-params');
          
          window.ReactNativeWebView.postMessage(JSON.stringify({
            type: 'native_action',
            action: action,
            params: params ? JSON.parse(params) : {}
          }));
        }
      });

      // Custom back button handler
      const backButton = document.querySelector('[data-back-button]');
      if (backButton) {
        backButton.addEventListener('click', function(e) {
          e.preventDefault();
          window.ReactNativeWebView.postMessage(JSON.stringify({
            type: 'navigate_back'
          }));
        });
      }
    })();
    true;
  `;

  const handleMessage = (event: any) => {
    try {
      const data = JSON.parse(event.nativeEvent.data);

      switch (data.type) {
        case 'native_action':
          if (data.action === 'open_profile') {
            Alert.alert(
              'WebView Action',
              `open_profile clicked\nParams: ${JSON.stringify(data.params)}`,
            );
            // Navigate to profile screen with params
            // navigation.navigate('Profile', data.params);
          } else if (data.action === 'open_cart') {
            Alert.alert('WebView Action', 'open_cart clicked');
            // Navigate to cart screen
            // navigation.navigate('Cart');
          } else {
            Alert.alert('WebView Action', `Unknown action: ${data.action}`);
          }
          break;

        case 'navigate_back':
          navigation.goBack();
          break;

        default:
          console.warn('Unknown message type:', data.type);
      }
    } catch (error) {
      console.error('Error handling WebView message:', error);
    }
  };

  if (loading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  return (
    <WebView
      source={{ uri: contentUrl || 'about:blank' }}
      style={styles.webview}
      injectedJavaScript={injectedJavaScript}
      onMessage={handleMessage}
      javaScriptEnabled={true}
      domStorageEnabled={true}
      startInLoadingState={true}
      renderLoading={() => (
        <ActivityIndicator
          style={styles.webviewLoader}
          size="large"
          color="#007AFF"
        />
      )}
    />
  );
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#fff',
  },
  webview: {
    flex: 1,
    marginBottom: 30,
  },
  webviewLoader: {
    position: 'absolute',
    top: '50%',
    left: '50%',
    marginLeft: -20,
    marginTop: -20,
  },
});

export default DynamicContentScreen;
