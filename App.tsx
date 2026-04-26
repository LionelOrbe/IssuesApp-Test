// App.tsx
import React, { useEffect } from 'react';
import { StatusBar } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';
import { SafeAreaProvider } from 'react-native-safe-area-context';
import { Provider } from 'react-redux';
import { store, useAppDispatch } from './src/store';
import { initIssues, fetchIssues } from './src/store/slices/issuesSlice';
import { useNetworkMonitor } from './src/hooks/useIssues';
import { AppNavigator } from './src/navigation/AppNavigator';
import { Colors } from './src/theme';

const AppRoot: React.FC = () => {
  const dispatch = useAppDispatch();
  useNetworkMonitor();
  useEffect(() => {
    dispatch(initIssues()).then(() => {
      dispatch(fetchIssues(false));
    });
  }, [dispatch]);
  return <AppNavigator />;
};

const App: React.FC = () => (
  <GestureHandlerRootView style={{ flex: 1 }}>
    <SafeAreaProvider>
      <Provider store={store}>
        <StatusBar barStyle="dark-content" backgroundColor={Colors.bgCard} />
        <AppRoot />
      </Provider>
    </SafeAreaProvider>
  </GestureHandlerRootView>
);

export default App;
