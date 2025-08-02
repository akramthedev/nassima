import React from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { Ionicons } from '@expo/vector-icons';
import { Platform, StatusBar, StyleSheet } from 'react-native';
import { GestureHandlerRootView } from 'react-native-gesture-handler';

import HomeScreen from './screens/Home';
import IngredientsScreen from './screens/IngredientsScreen';
import MealsScreen from './screens/MealsScreen';
import SingleMealScreen from './screens/SingleMealScreen';
import CreateMealScreen from "./screens/CreateMealScreen"
import PlannerScreen from "./screens/PlannerScreen"


const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

function MealsStack() {
  return (
    <Stack.Navigator screenOptions={{ headerShown: false }}>
      <Stack.Screen name="MealsList" component={MealsScreen} />
      <Stack.Screen name="SingleMeal" component={SingleMealScreen} />
      <Stack.Screen name="CreateMeal" component={CreateMealScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <GestureHandlerRootView style={styles.container}>
      <StatusBar backgroundColor="#fff" barStyle="dark-content" />
      <NavigationContainer>
        <Tab.Navigator
          screenOptions={({ route }) => ({
            headerShown: false,
            tabBarIcon: ({ focused, color, size }) => {
              let iconName;
              if (route.name === 'Home') iconName = focused ? 'home' : 'home-outline';
              if (route.name === 'Ingredients') iconName = focused ? 'list' : 'list-outline';
              if (route.name === 'Meals') iconName = focused ? 'fast-food' : 'fast-food-outline';
              if (route.name === 'Planner') iconName = focused ? 'calendar' : 'calendar-outline';
              return <Ionicons name={iconName} size={size} color={color} />;
            },
            tabBarActiveTintColor: '#000000',
            tabBarInactiveTintColor: 'gray',
            tabBarStyle: {
              position: 'absolute',
              bottom: 0,
              height: Platform.OS === 'android' ? 60 : 60,
              left: 20,
              right: 20,
              backgroundColor: '#fff',
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 3 },
              shadowOpacity: 0.1,
              shadowRadius: 5,
              elevation: 5,
            },
            tabBarLabelStyle: { fontSize: 12 },
          })}
        >
          <Tab.Screen name="Home" component={HomeScreen} />
          <Tab.Screen name="Planner" component={PlannerScreen} />
          <Tab.Screen name="Ingredients" component={IngredientsScreen} />
          <Tab.Screen name="Meals" component={MealsStack} />
        </Tab.Navigator>
      </NavigationContainer>
    </GestureHandlerRootView>
  );
}



const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
});


