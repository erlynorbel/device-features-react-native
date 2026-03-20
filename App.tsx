import React from 'react';
import { StatusBar } from 'expo-status-bar';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import * as Notifications from 'expo-notifications';

import { ThemeProvider, useTheme } from './src/context/ThemeContext';
import { EntryProvider } from './src/context/EntryContext';
import HomeScreen from './src/screens/HomeScreen';
import AddTravelEntryScreen from './src/screens/AddTravelEntryScreen';
import { RootStackParamList } from './src/types/navigation';

Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowBanner: true,
    shouldShowList: true,
    shouldPlaySound: true,
    shouldSetBadge: false,
  }),
});

const Stack = createNativeStackNavigator<RootStackParamList>();

function AppNavigator() {
  const { theme } = useTheme();

  return (
    <NavigationContainer theme={theme === 'dark' ? DarkTheme : DefaultTheme}>
      <StatusBar style={theme === 'dark' ? 'light' : 'dark'} />
      <Stack.Navigator>
        <Stack.Screen
          name="Home"
          component={HomeScreen}
          options={{ title: 'Travel Diary' }}
        />
        <Stack.Screen
          name="AddTravelEntry"
          component={AddTravelEntryScreen}
          options={{ title: 'Add Travel Entry' }}
        />
      </Stack.Navigator>
    </NavigationContainer>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <EntryProvider>
        <AppNavigator />
      </EntryProvider>
    </ThemeProvider>
  );
}
