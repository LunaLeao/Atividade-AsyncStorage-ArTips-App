import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainTabs from './MainTabs';
import CardDetailScreen from '../screens/CardDetailScreen/CardDetailScreen';

const Stack = createNativeStackNavigator();

const MainAppStack = () => {
  return (
    <Stack.Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      {/* Rota 1: O próprio navegador de abas */}
      <Stack.Screen 
        name="MainTabs" 
        component={MainTabs} 
      />
      
      {/* Rota 2: A tela de detalhe (que cobre as abas) */}
      <Stack.Screen 
        name="CardDetail" 
        component={CardDetailScreen} 
      />

    </Stack.Navigator>
  );
};

export default MainAppStack;