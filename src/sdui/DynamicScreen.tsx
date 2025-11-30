import { useNavigation } from '@react-navigation/native';
import React, { useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Image,
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import mockConfig from './mockScreenConfig.json';

interface ComponentConfig {
  type: string;
  [key: string]: any;
}

interface ScreenConfig {
  screen: string;
  version: string;
  components: ComponentConfig[];
}

const HeroBanner = ({ imageUrl, action }: any) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity onPress={() => handleAction(action, navigation)}>
      <Image
        source={{ uri: imageUrl }}
        style={styles.banner}
        resizeMode="cover"
      />
    </TouchableOpacity>
  );
};

const CtaButton = ({ text, backgroundColor, textColor, action }: any) => {
  const navigation = useNavigation();

  return (
    <TouchableOpacity
      style={[styles.button, { backgroundColor }]}
      onPress={() => handleAction(action, navigation)}
    >
      <Text style={[styles.buttonText, { color: textColor }]}>{text}</Text>
    </TouchableOpacity>
  );
};

const RestaurantGrid = ({ restaurantIds, layout }: any) => {
  return (
    <View style={styles.grid}>
      {restaurantIds.map((id: string) => (
        <View
          key={id}
          style={
            layout === '2-column' ? styles.gridItemHalf : styles.gridItemFull
          }
        >
          <Text>Restaurant {id}</Text>
        </View>
      ))}
    </View>
  );
};

const ComponentRegistry: { [key: string]: React.ComponentType<any> } = {
  hero_banner: HeroBanner,
  restaurant_grid: RestaurantGrid,
  cta_button: CtaButton,
};

function DynamicScreen({ screenId }: { screenId: string }) {
  const [config, setConfig] = useState<ScreenConfig | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetchScreenConfig(screenId);
  }, [screenId]);

  const fetchScreenConfig = async (id: string) => {
    try {
      console.log(id);
      // Mock: replace with real API
      //   const response = await fetch(`https://api.yourapp.com/screens/${id}`);
      //   if (!response.ok) throw new Error('Failed to fetch config');
      //   const data = await response.json();
      //   setConfig(data);
      await new Promise(res => setTimeout(() => res(undefined), 500));
      setConfig(mockConfig as ScreenConfig);
      setError(false);
    } catch (err) {
      console.error('Screen config fetch error:', err);
      setError(true);
      // Load from cache as fallback
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <View style={styles.centerContainer}>
        <ActivityIndicator size="large" color="#007AFF" />
      </View>
    );
  }

  if (error || !config) {
    return (
      <View style={styles.centerContainer}>
        <Text style={styles.errorText}>
          Unable to load content. Please check your connection.
        </Text>
        <TouchableOpacity
          style={styles.retryButton}
          onPress={() => fetchScreenConfig(screenId)}
        >
          <Text style={styles.retryText}>Retry</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <ScrollView style={styles.container}>
      {config.components.map((componentConfig, index) => {
        const Component = ComponentRegistry[componentConfig.type];

        if (!Component) {
          console.warn(`Unknown component: ${componentConfig.type}`);
          return null;
        }

        return (
          <Component
            key={`${componentConfig.type}-${index}`}
            {...componentConfig}
          />
        );
      })}
    </ScrollView>
  );
}

const handleAction = (action: string, navigation: any) => {
  if (!action) return;

  if (action.startsWith('navigate://')) {
    const route = action.replace('navigate://', '');
    const parts = route.split('/');
    const screenName = parts[0];
    const params = parts.slice(1);

    const screenMap: { [key: string]: string } = {
      products: 'ProductList',
      offers: 'OffersList',
      profile: 'UserProfile',
    };

    const targetScreen = screenMap[screenName] || screenName;
    navigation.navigate(targetScreen, {
      category: params.join('/'),
    });
  }
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  centerContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    padding: 20,
  },
  banner: {
    width: '100%',
    height: 200,
    borderRadius: 12,
    marginBottom: 16,
  },
  button: {
    padding: 16,
    borderRadius: 8,
    alignItems: 'center',
    marginVertical: 12,
    marginHorizontal: 16,
  },
  buttonText: {
    fontSize: 16,
    fontWeight: '600',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    padding: 16,
  },
  gridItemHalf: {
    width: '48%',
    height: 150,
    backgroundColor: '#f5f5f5',
    marginBottom: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  gridItemFull: {
    width: '100%',
    height: 150,
    backgroundColor: '#f5f5f5',
    marginBottom: 12,
    borderRadius: 8,
    justifyContent: 'center',
    alignItems: 'center',
  },
  errorText: {
    fontSize: 16,
    color: '#666',
    textAlign: 'center',
    marginBottom: 16,
  },
  retryButton: {
    paddingHorizontal: 24,
    paddingVertical: 12,
    backgroundColor: '#007AFF',
    borderRadius: 8,
  },
  retryText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
  },
});

export default DynamicScreen;
