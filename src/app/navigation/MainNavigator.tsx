import React, { useEffect } from 'react';
import { createStackNavigator, StackCardStyleInterpolator } from '@react-navigation/stack';
import SplashScreen from 'react-native-splash-screen';
import { LoginScreen } from '@/features/auth/screens';

export type RootStackParams = {
  BottomTabNavigator: undefined;
  LoadingScreen: undefined,
  LoginScreen: undefined,
  MainScreen: undefined,
  NewPasswordScreen: undefined,
  ProductsScreen: undefined,
  RegisterScreen: undefined,
  Profile: undefined,
};

const Stack = createStackNavigator<RootStackParams>();

const fadeAnimation: StackCardStyleInterpolator = ({ current }) => {
  return {
    cardStyle: {
      opacity: current.progress,
    },
  };
};

const MainNavigator = () => {
  useEffect(() => {
    SplashScreen.hide();
  }, []);

  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen options={{ cardStyleInterpolator: fadeAnimation }} name={'LoginScreen'} component={LoginScreen} />
    </Stack.Navigator>
  );
};

export default MainNavigator;
