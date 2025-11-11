import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import Icon from 'react-native-vector-icons/Ionicons';
import HomeScreen from '../screens/HomeScreen/HomeScreen';
import SavedScreen from '../screens/SavedScreen/SavedScreen';
import ProfileScreen from '../screens/ProfileScreen/ProfileScreen';

const Tab = createBottomTabNavigator();

const MainTabs = () => {
  return (
    <Tab.Navigator
      screenOptions={({ route }) => ({
        headerShown: false,
        tabBarActiveTintColor: '#fff',
        tabBarInactiveTintColor: '#AB9EBA',
        tabBarStyle: {
          backgroundColor: '#1D1428',
        },
        // Função para definir o ícone de cada aba
        tabBarIcon: ({ color, size, focused }) => {
          let iconName = '';

          if (route.name === 'Home') {
            iconName = focused ? 'home' : 'home-outline';
          } else if (route.name === 'Salvos') {
            iconName = focused ? 'bookmark' : 'bookmark-outline';
          } else if (route.name === 'Perfil') {
            iconName = focused ? 'person' : 'person-outline';
          }

          return <Icon name={iconName} size={size} color={color} />;
        },
      })}
    >

      <Tab.Screen name="Home" component={HomeScreen} />
      <Tab.Screen name="Salvos" component={SavedScreen} />
      <Tab.Screen name="Perfil" component={ProfileScreen} />
      
    </Tab.Navigator>
  );
};

export default MainTabs;