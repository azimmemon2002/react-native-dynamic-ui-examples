import remoteConfig from '@react-native-firebase/remote-config';
import React, { createContext, useContext, useEffect, useState } from 'react';

const DEFAULTS = {
  enable_new_checkout: false,
  primary_color: '#007AFF',
  home_layout: 'grid',
  banner_message: 'Welcome to our app!',
  max_cart_items: 20,
};

type ConfigType = typeof DEFAULTS;

const ConfigContext = createContext<ConfigType>(DEFAULTS);

export const RemoteConfigProvider = ({
  children,
}: {
  children: React.ReactNode;
}) => {
  const [config, setConfig] = useState<ConfigType>(DEFAULTS);
  const [, setInitialized] = useState(false);

  useEffect(() => {
    initializeRemoteConfig();
  }, []);

  const initializeRemoteConfig = async () => {
    try {
      await remoteConfig().setDefaults(DEFAULTS);

      await remoteConfig().setConfigSettings({
        minimumFetchIntervalMillis: __DEV__ ? 0 : 3600000, // 0 for dev to always fetch
      });

      // Fetch and activate config
      const fetchedRemotely = await remoteConfig().fetchAndActivate();
      console.log('[RC] fetchAndActivate ->', fetchedRemotely);

      // Extra debug info
      const lastFetchStatus = remoteConfig().lastFetchStatus;
      console.log('[RC] lastFetchStatus:', lastFetchStatus);
      if (fetchedRemotely) {
        console.log('Config fetched from backend');
      } else {
        console.log('Config not fetched, using cached values');
      }

      const allValues = remoteConfig().getAll();
      console.log('🚀 ~ initializeRemoteConfig ~ allValues:', allValues);
      const parsedConfig: any = { ...DEFAULTS };

      Object.entries(allValues).forEach(([key, entry]) => {
        const value = entry.asString();

        if (value === 'true' || value === 'false') {
          parsedConfig[key] = value === 'true';
        } else if (!isNaN(Number(value))) {
          parsedConfig[key] = Number(value);
        } else {
          parsedConfig[key] = value;
        }
      });

      setConfig(parsedConfig);
      setInitialized(true);
    } catch (error) {
      console.error('Remote config initialization failed:', error);
      setInitialized(true);
    }
  };

  return (
    <ConfigContext.Provider value={config}>{children}</ConfigContext.Provider>
  );
};

export const useRemoteConfig = () => {
  const context = useContext(ConfigContext);
  if (!context) {
    throw new Error('useRemoteConfig must be used within RemoteConfigProvider');
  }
  return context;
};
