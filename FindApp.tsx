import MainNavigator from '@/app/navigation/MainNavigator';
import { ThemeContextProvider } from '@/app/providers/ThemeContext';
import { NavigationContainer } from '@react-navigation/native';
import React from 'react';

export const FindApp = () => {
  return (
    <NavigationContainer>
      <ThemeContextProvider>
        <MainNavigator />
      </ThemeContextProvider>
    </NavigationContainer>
  );
};
