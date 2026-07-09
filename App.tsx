import React from 'react';
import { View, Text } from 'react-native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer } from '@react-navigation/native';
import Ionicons from 'react-native-vector-icons/Ionicons';


import HomeScreen from './src/screens/home';
import AboutScreen from './src/screens/Focus';
import StatsScreen from './src/screens/stats';
import SettingsScreen from './src/screens/Settings';

const Tab= createBottomTabNavigator();

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={{headerShown:false}}
      >
        <Tab.Screen name="Home" component={HomeScreen} options={{tabBarIcon:({ color,size })=>(
          <Ionicons
            name="home"
            size={size}
            color={color}
          />
          )
        }}
        />
        <Tab.Screen name="Focus" component={AboutScreen} options={{tabBarIcon:({color,size})=>
          (<Ionicons
            name="timer"
            size={size}
            color={color}
          />
          )
        }} />
        <Tab.Screen name="Stats" component={StatsScreen} options={{tabBarIcon:({color,size})=>
          (<Ionicons
            name="bar-chart"
            size={size}
            color={color}
          />
          )
        }} />
        <Tab.Screen name="Settings" component={SettingsScreen} options={{tabBarIcon:({color,size})=>
          (<Ionicons
            name="settings"
            size={size}
            color={color}
          />)
        }} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}