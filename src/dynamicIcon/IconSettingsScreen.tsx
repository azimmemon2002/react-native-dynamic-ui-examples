import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  NativeModules,
} from 'react-native';

const { IconSwitcher } = NativeModules;

function IconSettingsScreen() {
  const changeAppIcon = async (iconName: string) => {
    try {
      console.log('🚀 ~ changeAppIcon ~ IconSwitcher:', IconSwitcher);
      if (!IconSwitcher) {
        Alert.alert('Error', 'Icon switcher is not available');
        return;
      }

      const result = await IconSwitcher.changeIcon(iconName);
      console.log('🚀 ~ changeAppIcon ~ result:', result);
      Alert.alert(
        'Success',
        'App icon will update shortly! It may take a few seconds to appear.',
        [{ text: 'OK' }],
      );
    } catch (error) {
      console.error('Icon change error:', error);
      Alert.alert('Error', 'Failed to change app icon');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Choose App Icon</Text>

      <TouchableOpacity
        style={styles.iconOption}
        onPress={() => changeAppIcon('default')}
      >
        <Text style={styles.iconLabel}>🏠 Default Icon</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.iconOption}
        onPress={() => changeAppIcon('winter')}
      >
        <Text style={styles.iconLabel}>❄️ Winter Icon</Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.iconOption}
        onPress={() => changeAppIcon('summer')}
      >
        <Text style={styles.iconLabel}>☀️ Summer Icon</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: '#fff',
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 24,
  },
  iconOption: {
    padding: 16,
    backgroundColor: '#f5f5f5',
    borderRadius: 8,
    marginBottom: 12,
  },
  iconLabel: {
    fontSize: 18,
  },
});

export default IconSettingsScreen;
