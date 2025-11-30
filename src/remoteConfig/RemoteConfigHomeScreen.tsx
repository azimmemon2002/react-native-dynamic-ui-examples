import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRemoteConfig } from './RemoteConfigProvider';

const GridView = () => <Text>Grid Layout</Text>;
const ListView = () => <Text>List Layout</Text>;
function RemoteConfigHomeScreen() {
  const config = useRemoteConfig();
  console.log('🚀 ~ RemoteConfigHomeScreen ~ config:', config);

  return (
    <View style={styles.container}>
      <View style={styles.banner}>
        <Text style={styles.bannerText}>{config.banner_message}</Text>
      </View>

      {config.enable_new_checkout && (
        <View style={styles.newFeature}>
          <Text>✨ Try our new checkout experience!</Text>
        </View>
      )}

      {config.home_layout === 'grid' ? <GridView /> : <ListView />}

      <TouchableOpacity
        style={[styles.actionButton, { backgroundColor: config.primary_color }]}
      >
        <Text style={styles.buttonText}>Get Started</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 16, backgroundColor: '#fff' },
  banner: {
    padding: 16,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
    marginBottom: 16,
  },
  bannerText: { fontSize: 16, textAlign: 'center' },
  newFeature: {
    padding: 12,
    backgroundColor: '#e3f2fd',
    borderRadius: 8,
    marginBottom: 16,
  },
  actionButton: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 16,
  },
  buttonText: { color: '#fff', fontSize: 16, fontWeight: '600' },
});

export default RemoteConfigHomeScreen;
