import { View, Image, StyleSheet, StatusBar, AppState, Linking } from "react-native";
import React, { useEffect } from "react";
import { NavigationContainer } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { navigationRef, replace } from './src/navigationRef';
import { GoalProvider } from './src/context/GoalContext';
import PreviewScreen from './src/screens/PreviewScreen';
import WelcomeScreen from './src/screens/WelcomeScreen';
import HomeScreen from './src/screens/HomeScreen';
import AddGoalScreen from './src/screens/AddGoalScreen';
import GoalDetailScreen from './src/screens/GoalDetailScreen';
import EditGoalScreen from './src/screens/EditGoalScreen';
import SettingScreen from './src/screens/SettingScreen';
import ExpensesScreen from './src/screens/ExpensesScreen';
import { requestTrackingPermissionsAsync } from "expo-tracking-transparency";

const Stack = createStackNavigator();

export default function App() {

  useEffect(() => {
  const handleDeepLink = (url) => {
    if (!url || globalThis.__deeplinkRedirected) return;

    globalThis.__deeplinkRedirected = true;
    replace('Preview');
  };

  Linking.getInitialURL().then(handleDeepLink);

  const subscription = Linking.addEventListener('url', ({ url }) => {
    handleDeepLink(url);
  });

  return () => subscription.remove();
}, []);

  const getPermission = async () => {
    if (AppState.currentState === "active") {
      await requestTrackingPermissionsAsync();
    } else {
      setTimeout(() => getPermission(), 100);
    }
  };

  useEffect(() => {
    getPermission();
  }, []);

  return (
    <GoalProvider>
      <NavigationContainer ref={navigationRef}>
        <StatusBar 
            barStyle="light-content" 
            backgroundColor="transparent" 
            translucent 
          />
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          <Stack.Screen name="Preview" component={PreviewScreen} />
          <Stack.Screen name="Welcome" component={WelcomeScreen} />
          <Stack.Screen name="Home" component={HomeScreen} />
          <Stack.Screen name="AddGoal" component={AddGoalScreen} />
          <Stack.Screen name="GoalDetail" component={GoalDetailScreen} />
          <Stack.Screen name="EditGoal" component={EditGoalScreen} />
          <Stack.Screen name="Expenses" component={ExpensesScreen} />
          <Stack.Screen name="Setting" component={SettingScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </GoalProvider>
  );
}
