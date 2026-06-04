// App.tsx
import React, { useState, useEffect } from 'react';
import { StatusBar, ActivityIndicator, View } from 'react-native';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import AsyncStorage from '@react-native-async-storage/async-storage';

import OnboardingScreen from './src/screens/OnboardingScreen';
import HomeScreen from './src/screens/HomeScreen';
import OfflineScreen from './src/screens/OfflineScreen';
import OnlineScreen from './src/screens/OnlineScreen';
import TournamentScreen from './src/screens/TournamentScreen';
import { Palette } from './src/theme/colors';

const Stack = createNativeStackNavigator();

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [initialRoute, setInitialRoute] = useState('Onboarding');

  useEffect(() => {
    const checkProfile = async () => {
      try {
        const savedPseudo = await AsyncStorage.getItem('@user_pseudo');
        if (savedPseudo) {
          setInitialRoute('Home');
        }
      } catch (e) {
        console.error(e);
      } finally {
        setIsLoading(false);
      }
    };
    checkProfile();
  }, []);

  if (isLoading) {
    return (
      <View style={{ flex: 1, backgroundColor: Palette.background, justifyContent: 'center' }}>
        <ActivityIndicator size="large" color={Palette.roseGold} />
      </View>
    );
  }

  return (
    <NavigationContainer>
      <StatusBar barStyle="light-content" backgroundColor={Palette.background} />
      <Stack.Navigator 
        initialRouteName={initialRoute}
        screenOptions={{
          headerShown: false,
          animation: 'slide_from_right'
        }}
      >
        <Stack.Screen name="Onboarding" component={OnboardingScreen} />
        <Stack.Screen name="Home" component={HomeScreen} />
        <Stack.Screen name="Offline" component={OfflineScreen} />
        <Stack.Screen name="Online" component={OnlineScreen} />
        <Stack.Screen name="Tournament" component={TournamentScreen} />
      </Stack.Navigator>
    </NavigationContainer>
  );
}