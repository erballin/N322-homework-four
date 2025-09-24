import * as React from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import Ionicons from "react-native-vector-icons/Ionicons";
import { IconSymbol } from "@/components/ui/icon-symbol";

// import your existing screens
import HomeScreen from "./screens/HomeScreen";
import ResourcesScreen from "./screens/ResourcesScreen";
import ProfileScreen from "./screens/ProfileScreen";
import DetailsScreen from "./screens/DetailsScreen";

const Tab = createBottomTabNavigator();
const Stack = createNativeStackNavigator();

// Stack for Home tab
function HomeStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen name="HomeMain" component={HomeScreen} options={{ title: "Home" }} />
      <Stack.Screen name="Details" component={DetailsScreen} />
    </Stack.Navigator>
  );
}

// Stack for Resources tab
function ResourcesStack() {
  return (
    <Stack.Navigator>
      <Stack.Screen
        name="ResourcesMain"
        component={ResourcesScreen}
        options={{ title: "Resources" }}
      />
      <Stack.Screen name="Details" component={DetailsScreen} />
    </Stack.Navigator>
  );
}

export default function App() {
  return (
    <NavigationContainer>
      <Tab.Navigator
        screenOptions={({ route }) => ({
          tabBarIcon: ({ focused, color, size }) => {
            let iconName;
            if (route.name === "Home") {
              iconName = focused ? "house.fill" : "house";
            } else if (route.name === "Resources") {
              iconName = focused ? "book.fill" : "book";
            } else if (route.name === "Profile") {
              iconName = focused ? "dog.fill" : "dog";
            }
            return <IconSymbol name={iconName} size={size} color={color} />;
          },
          tabBarActiveTintColor: "#ca04dcff",
          tabBarInactiveTintColor: "gray",
          headerShown: false, // stack headers will handle titles
        })}>
        <Tab.Screen name="Home" component={HomeStack} />
        <Tab.Screen name="Resources" component={ResourcesStack} />
        <Tab.Screen name="Profile" component={ProfileScreen} />
      </Tab.Navigator>
    </NavigationContainer>
  );
}
