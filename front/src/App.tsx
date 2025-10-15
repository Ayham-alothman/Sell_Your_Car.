import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';

import { RootStackParamList } from './types/navigation';

import Home from './pages/HomeScreen';
import OnBordaring from './pages/OnBoradringScreen';

import { store } from './store/main.store';
import { Provider } from 'react-redux';
import { CheckInitApp } from './functions/check.init.app';


const Stack = createNativeStackNavigator<RootStackParamList>();



export default function App() {

  const Init=CheckInitApp();
  
  return(
    <Provider store={store}>
    <NavigationContainer>
    <Stack.Navigator  screenOptions={{ headerShown: false }} >
      {!Init&&<Stack.Screen 
        
        name="OnBordarig" 
        component={OnBordaring}
       
      />}
      <Stack.Screen 
        
        name="Home" 
        component={Home}
       
      />
      
      
    </Stack.Navigator>
  </NavigationContainer>
  </Provider>
  )
} 