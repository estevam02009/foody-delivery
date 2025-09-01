import React from "react";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";

import WelcomeScreen from "../screens/WelcomeScreen";
import LoginScreen from "../screens/LoginScreen";
// import HomeScreen from "../screens/HomeScreen";
// import OrdersScreen from "../screens/OrderScreen";
// import SettingsScreen from "../screens/SettingsScreen";

const Stack = createNativeStackNavigator();
const Tab = createBottomTabNavigator();


// function MainTabs() {
//     return (
//         <Tab.Navigator screenOptions={{ headerShown: false }}>
//             <Tab.Screen name="Home" component={HomeScreen} options={{ tabBarLabel: 'Início' }} />
//             <Tab.Screen name='Order' component={OrdersScreen} options={{ tabBarLabel: 'Pedidos' }} />
//             <Tab.Screen name="Settings" component={SettingsScreen} options={{ tabBarLabel: 'Configurações' }} />
//         </Tab.Navigator>
//     );
// }

export default function RootNavigator() {
    return (
        <Stack.Navigator screenOptions={{ headerShown: false }}>
            <Stack.Screen name="Welcome" component={WelcomeScreen} />
            <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Identificação' }} />
        </Stack.Navigator>
    );
}