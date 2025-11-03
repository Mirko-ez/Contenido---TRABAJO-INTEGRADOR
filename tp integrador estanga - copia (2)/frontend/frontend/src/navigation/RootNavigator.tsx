import React, { useContext } from "react";
import { NavigationContainer } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { View, ActivityIndicator } from "react-native";

import LoginScreen from "../screens/LoginScreen";
import RegisterScreen from "../screens/RegisterScreen";
import HomeScreen from "../screens/HomeScreen";
import AgregarLibroScreen from "../screens/AgregarLibroScreen";
import SolicitudesScreen from "../screens/SolicitudesScreen";
import LibroDetalleScreen from "../screens/LibroDetalleScreen";
import PerfilScreen from "../screens/PerfilScreen";

import { AuthContext } from "../context/AuthContext";

const Stack = createNativeStackNavigator();

const LoadingScreen = () => (
  <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
    <ActivityIndicator size="large" color="#007AFF" />
  </View>
);

export default function RootNavigator() {
  const { user, initialized } = useContext(AuthContext);

  // 👇 SI NO TERMINÓ DE CARGAR, MUESTRA LOADING
  if (!initialized) {
    return <LoadingScreen />;
  }

  return (
    <NavigationContainer>
      <Stack.Navigator 
        screenOptions={{ headerShown: false }}
        initialRouteName={user ? "Home" : "Login"}
      >
        {!user ? (
          // 👇 USUARIO NO LOGUEADO
          <>
            <Stack.Screen name="Login" component={LoginScreen} />
            <Stack.Screen name="Register" component={RegisterScreen} />
          </>
        ) : (
          // 👇 USUARIO LOGUEADO - SOLO HomeScreen PARA TODOS
          <>
            <Stack.Screen name="Home" component={HomeScreen} />
            <Stack.Screen name="AgregarLibro" component={AgregarLibroScreen} />
            <Stack.Screen name="Solicitudes" component={SolicitudesScreen} />
            <Stack.Screen name="LibroDetalle" component={LibroDetalleScreen} />
            <Stack.Screen name="Perfil" component={PerfilScreen} />
          </>
        )}
      </Stack.Navigator>
    </NavigationContainer>
  );
}