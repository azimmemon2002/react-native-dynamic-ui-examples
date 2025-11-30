import { NavigationContainer } from '@react-navigation/native';
import React from 'react';
import { ScrollView, StyleSheet, Text, TouchableOpacity } from 'react-native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import IconSettingsScreen from '../dynamicIcon/IconSettingsScreen';
import RemoteConfigHomeScreen from '../remoteConfig/RemoteConfigHomeScreen';
import { RemoteConfigProvider } from '../remoteConfig/RemoteConfigProvider';
import DynamicScreen from '../sdui/DynamicScreen';
import DynamicContentScreen from '../webview/DynamicContentScreen';
import HybridProductScreen from '../webview/HybridProductScreen';

export type RootStackParamList = {
  Home: undefined;
  SDUI: undefined;
  RemoteConfig: undefined;
  DynamicIcon: undefined;
  WebViewContent: undefined;
  HybridProduct: { productId: string };
  AssetDelivery: undefined;
};

const Stack = createNativeStackNavigator<RootStackParamList>();

function DemoListScreen({ navigation }: any) {
  const items = [
    { label: 'Method 1 – Server-Driven UI', screen: 'SDUI' },
    { label: 'Method 2 – Firebase Remote Config', screen: 'RemoteConfig' },
    { label: 'Method 3 – Dynamic App Icons (Android)', screen: 'DynamicIcon' },
    {
      label: 'Method 4 – Dynamic Web Content (WebView)',
      screen: 'WebViewContent',
    },
    {
      label: 'Method 4 – Hybrid Product Screen',
      screen: 'HybridProduct',
      params: { productId: '1' },
    },
  ];

  return (
    <ScrollView contentContainerStyle={styles.container}>
      <Text style={styles.title}>Dynamic UI Examples</Text>
      {items.map(item => (
        <TouchableOpacity
          key={item.label}
          style={styles.card}
          onPress={() => navigation.navigate(item.screen, item.params)}
        >
          <Text style={styles.cardText}>{item.label}</Text>
        </TouchableOpacity>
      ))}
    </ScrollView>
  );
}

export default function RootNavigator() {
  // return <Text>Hellow</Text>;
  return (
    <RemoteConfigProvider>
      <SafeAreaProvider>
        <NavigationContainer>
          <Stack.Navigator initialRouteName="Home">
            <Stack.Screen name="Home" component={DemoListScreen} />
            <Stack.Screen name="SDUI" options={{ title: 'Method-1 SDUI' }}>
              {() => <DynamicScreen screenId="home" />}
            </Stack.Screen>
            <Stack.Screen
              name="RemoteConfig"
              component={RemoteConfigHomeScreen}
              options={{ title: 'Method-2 Remote Config' }}
            />
            <Stack.Screen
              name="DynamicIcon"
              options={{ title: 'Method-3 Dynamic App Icon' }}
              component={IconSettingsScreen}
            />
            <Stack.Screen
              name="WebViewContent"
              options={{ title: 'Method-4 WebView' }}
              component={DynamicContentScreen}
            />
            <Stack.Screen
              name="HybridProduct"
              options={{ title: 'Method-4 Hybrid Product' }}
              component={HybridProductScreen}
            />
          </Stack.Navigator>
        </NavigationContainer>
      </SafeAreaProvider>
    </RemoteConfigProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },
  title: {
    fontSize: 22,
    fontWeight: '700',
    marginBottom: 16,
  },
  card: {
    padding: 16,
    borderRadius: 12,
    backgroundColor: '#f5f5f5',
    marginBottom: 12,
  },
  cardText: {
    fontSize: 16,
    fontWeight: '500',
  },
});
