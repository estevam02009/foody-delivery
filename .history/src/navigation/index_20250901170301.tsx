import React from 'react';
import { createNativeStackNavigator } from '@react-navigation/native-stack';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import WelcomeScreen from '../screens/WelcomeScreen';
import LoginScreen from '../screens/LoginScreen';
import RegisterScreen from '../screens/RegisterScreen';
import HomeScreen from '../screens/HomeScreen';
import CheckoutScreen from '../screens/CheckoutScreen';
import SuccessScreen from '../screens/SuccessScreen';
import OrdersScreen from '../screens/OrdersScreen';
import OrderDetailsScreen from '../screens/OrderDetailsScreen';
import SettingsScreen from '../screens/SettingsScreen';
import AdminLoginScreen from '../screens/AdminLoginScreen';
import AdminHomeScreen from '../screens/AdminHomeScreen';
import AdminEditItemScreen from '../screens/AdminEditItemScreen';


const Stack = createNativeStackNavigator();
const Tabs = createBottomTabNavigator();


function MainTabs() {
    return (
        <Tabs.Navigator screenOptions={{ headerShown: false }}>
            <Tabs.Screen name="Home" component={HomeScreen} options={{ title: 'Início' }} />
            <Tabs.Screen name="Orders" component={OrdersScreen} options={{ title: 'Pedidos' }} />
            <Tabs.Screen name="Settings" component={SettingsScreen} options={{ title: 'Configurações' }} />
        </Tabs.Navigator>
    );
}


export default function RootNavigator() {
    return (
        <Stack.Navigator>
            <Stack.Screen name="Welcome" component={WelcomeScreen} options={{ headerShown: false }} />
            <Stack.Screen name="Login" component={LoginScreen} options={{ title: 'Identificação' }} />
            <Stack.Screen name="Register" component={RegisterScreen} options={{ title: 'Criar conta' }} />


            <Stack.Screen name="Main" component={MainTabs} options={{ headerShown: false }} />
            <Stack.Screen name="Checkout" component={CheckoutScreen} options={{ title: 'Finalizar Pedido' }} />
            <Stack.Screen name="Success" component={SuccessScreen} options={{ headerShown: false }} />
            <Stack.Screen name="OrderDetails" component={OrderDetailsScreen} options={{ title: 'Detalhes do Pedido' }} />


            <Stack.Screen name="AdminLogin" component={AdminLoginScreen} options={{ title: 'Admin' }} />
            <Stack.Screen name="AdminHome" component={AdminHomeScreen} options={{ title: 'Admin' }} />
            <Stack.Screen name="AdminEditItem" component={AdminEditItemScreen} options={{ title: 'Editar Produto' }} />
        </Stack.Navigator>
    );
}