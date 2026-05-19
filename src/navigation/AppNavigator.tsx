import React from 'react';
import { NavigationContainer, DefaultTheme, DarkTheme } from '@react-navigation/native';
import { createStackNavigator } from '@react-navigation/stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { useUserStore } from '../store/useUserStore';
import { CustomTabBar } from '../components/navigation/CustomTabBar';

// Onboarding
import { OnboardingScreen } from '../screens/onboarding/OnboardingScreen';
import { LevelSelectScreen } from '../screens/onboarding/LevelSelectScreen';

// Main tabs
import { HomeScreen } from '../screens/main/HomeScreen';
import { WorkoutScreen } from '../screens/main/WorkoutScreen';
import { ProgressScreen } from '../screens/main/ProgressScreen';
import { NutritionScreen } from '../screens/main/NutritionScreen';
import { ProfileScreen } from '../screens/main/ProfileScreen';

// Detail screens
import { WorkoutDetailScreen } from '../screens/workout/WorkoutDetailScreen';
import { ActiveWorkoutScreen } from '../screens/workout/ActiveWorkoutScreen';
import { ExerciseDetailScreen } from '../screens/workout/ExerciseDetailScreen';
import { CounterScreen } from '../screens/tools/CounterScreen';

const Stack = createStackNavigator();
const Tab = createBottomTabNavigator();

const TabNavigator = () => (
  <Tab.Navigator tabBar={(props) => <CustomTabBar {...props} />} screenOptions={{ headerShown: false }}>
    <Tab.Screen name="Home" component={HomeScreen} />
    <Tab.Screen name="Workout" component={WorkoutScreen} />
    <Tab.Screen name="Progress" component={ProgressScreen} />
    <Tab.Screen name="Nutrition" component={NutritionScreen} />
    <Tab.Screen name="Profile" component={ProfileScreen} />
  </Tab.Navigator>
);

export const AppNavigator = () => {
  const { isOnboarded, user } = useUserStore();
  const isDark = user?.theme !== 'light';

  const navTheme = isDark
    ? { ...DarkTheme, colors: { ...DarkTheme.colors, background: '#0A0A0F', card: '#15151F', border: '#2A2A3E', text: '#FFFFFF', primary: '#6C63FF', notification: '#FF6584' } }
    : { ...DefaultTheme, colors: { ...DefaultTheme.colors, background: '#F0F0F8', card: '#FFFFFF', border: '#E0E0F0', text: '#12121A', primary: '#6C63FF', notification: '#FF6584' } };

  return (
    <NavigationContainer theme={navTheme}>
      <Stack.Navigator screenOptions={{ headerShown: false, animationEnabled: true, cardStyleInterpolator: ({ current, layouts }) => ({
        cardStyle: { opacity: current.progress, transform: [{ translateX: current.progress.interpolate({ inputRange: [0, 1], outputRange: [layouts.screen.width * 0.3, 0] }) }] },
      }) }}>
        {!isOnboarded ? (
          <>
            <Stack.Screen name="Onboarding" component={OnboardingScreen} />
            <Stack.Screen name="LevelSelect" component={LevelSelectScreen} />
          </>
        ) : (
          <>
            <Stack.Screen name="Main" component={TabNavigator} />
            <Stack.Screen name="WorkoutDetail" component={WorkoutDetailScreen} />
            <Stack.Screen name="ActiveWorkout" component={ActiveWorkoutScreen} options={{ gestureEnabled: false }} />
            <Stack.Screen name="ExerciseDetail" component={ExerciseDetailScreen} />
            <Stack.Screen name="Counter" component={CounterScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
};
