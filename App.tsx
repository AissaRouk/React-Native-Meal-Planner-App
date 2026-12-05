// App.tsx
import React, { useEffect, useState } from 'react';
import { NavigationContainer } from '@react-navigation/native';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import MainScreen from './src/Screens/MainScreen';
import { RecipesScreen } from './src/Screens/RecipesScreen';
import RecipeScreen from './src/Screens/RecipeScreen';
import PantryScreen from './src/Screens/PantryScreen';
import GroceryListScreen from './src/Screens/GroceryListScreen';
import LoginScreen from './src/Screens/LoginScreen';
import RegisterScreen from './src/Screens/RegisterScreen';
import { AppProvider } from './src/Context/Context';
import {
  getAuth,
  onAuthStateChanged,
  FirebaseAuthTypes, // Import FirebaseAuthTypes
} from '@react-native-firebase/auth';
const Stack = createNativeStackNavigator();

export const MainScreenName = 'MainScreen',
  RecipesScreenName = 'RecipesScreen',
  RecipeScreenName = 'RecipeScreen',
  PantryScreenName = 'PantryScreen',
  GroceryListScreenName = 'GroceryListScreen',
  LoginScreenName = 'LoginScreen',
  RegisterScreenName = 'RegisterScreen';

export default function App() {
  const [initializing, setInitializing] = useState(true);
  const [user, setUser] = useState<FirebaseAuthTypes.User | null>(null);
  const auth = getAuth();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, u => {
      setUser(u);
      if (initializing) setInitializing(false);
    });
    return unsubscribe;
  }, [initializing]);

  // While waiting for Firebase to tell us if we're logged in or not…
  if (initializing) return null;

  return (
    <AppProvider key={user?.uid ?? 'signed-out'} userId={user?.uid ?? null}>
      <NavigationContainer>
        <Stack.Navigator screenOptions={{ headerShown: false }}>
          {user ? (
            // logged in
            <>
              <Stack.Screen name={MainScreenName} component={MainScreen} />
              <Stack.Screen
                name={RecipesScreenName}
                component={RecipesScreen}
              />
              <Stack.Screen name={RecipeScreenName} component={RecipeScreen} />
              <Stack.Screen name={PantryScreenName} component={PantryScreen} />
              <Stack.Screen
                name={GroceryListScreenName}
                component={GroceryListScreen}
              />
            </>
          ) : (
            // not logged in
            <>
              <Stack.Screen name={LoginScreenName} component={LoginScreen} />
              <Stack.Screen name={RegisterScreenName} component={RegisterScreen} />
            </>
          )}
        </Stack.Navigator>
      </NavigationContainer>
    </AppProvider>
  );
}
