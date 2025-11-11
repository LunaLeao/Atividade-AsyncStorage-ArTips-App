import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { useAuth } from '../context/AuthContext';
import AuthStack from './AuthStack';
import MainAppStack from './MainAppStack';
import { View, ActivityIndicator } from 'react-native';

const Stack = createNativeStackNavigator();

const RootNavigator = () => {
  // Consome o estado do AuthContext
  const { userToken, isLoading } = useAuth();

  // 1. Mostra um "Loading" enquanto o useEffect do Context está lendo o AsyncStorage
  if (isLoading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <ActivityIndicator size="large" />
      </View>
    );
  }

  // 2. Renderização condicional
  // Se o token for nulo, mostra o Stack de Login (AuthStack)
  // Se o token existir, mostra o Stack principal do App (MainAppStack)
  return (
    <NavigationContainer>
      <Stack.Navigator screenOptions={{ headerShown: false }}>
        {userToken == null ? (
          <Stack.Screen name="Auth" component={AuthStack} />
        ) : (
          <Stack.Screen name="App" component={MainAppStack} />
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};

export default RootNavigator;