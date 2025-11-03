import React, { createContext, useState, useEffect, ReactNode } from "react";
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as WebBrowser from 'expo-web-browser';
import * as Google from 'expo-auth-session/providers/google';
import axios from "axios";
import { API_URL } from "../../config";

WebBrowser.maybeCompleteAuthSession();

type User = {
  id?: number;
  nombre: string;
  email: string;
  rol: "usuario" | "autor" | "bibliotecario";
  foto?: string | null;
};

type AuthContextType = {
  user: User | null;
  login: (userData: User) => Promise<void>;
  logout: () => Promise<void>;
  updateUser: (newData: Partial<User>) => Promise<void>;
  loginWithGoogle: () => Promise<User>;
  loading: boolean;
  initialized: boolean;
};

export const AuthContext = createContext<AuthContextType>({
  user: null,
  login: async () => {},
  logout: async () => {},
  updateUser: async () => {},
  loginWithGoogle: async () => { return {} as User; },
  loading: false,
  initialized: false,
});

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(false);
  const [initialized, setInitialized] = useState(false);

  // 👇 CONFIGURACIÓN DE GOOGLE AUTH SESSION
  const [request, response, promptAsync] = Google.useAuthRequest({
    webClientId: '781440172824-06ubv1360ul4ve14p1ks8kmvfeh8f289.apps.googleusercontent.com',
    iosClientId: '781440172824-06ubv1360ul4ve14p1ks8kmvfeh8f289.apps.googleusercontent.com',
    androidClientId: '781440172824-06ubv1360ul4ve14p1ks8kmvfeh8f289.apps.googleusercontent.com',
  });

  // 👇 CARGAR USUARIO AL INICIAR
  useEffect(() => {
    const loadUser = async () => {
      try {
        console.log("🔄 CARGANDO USUARIO DESDE ASYNCSTORAGE...");
        const storedUser = await AsyncStorage.getItem("user");
        
        if (storedUser) {
          const userData = JSON.parse(storedUser);
          console.log("✅ USUARIO CARGADO:", userData);
          setUser(userData);
        } else {
          console.log("ℹ️ NO HAY USUARIO GUARDADO");
        }
      } catch (error) {
        console.error("❌ ERROR AL CARGAR USUARIO:", error);
      } finally {
        setInitialized(true);
        console.log("🎯 AUTH CONTEXT INICIALIZADO");
      }
    };
    
    loadUser();
  }, []);

  const login = async (userData: User) => {
    try {
      console.log("💾 GUARDANDO USUARIO EN ASYNCSTORAGE:", userData);
      await AsyncStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
      console.log("✅ USUARIO GUARDADO");
    } catch (error) {
      console.error("❌ ERROR AL GUARDAR USUARIO:", error);
      throw error;
    }
  };

  const logout = async () => {
    try {
      console.log("🚪 CERRANDO SESIÓN...");
      await AsyncStorage.removeItem("user");
      setUser(null);
      console.log("✅ SESIÓN CERRADA");
    } catch (error) {
      console.error("❌ ERROR AL CERRAR SESIÓN:", error);
      throw error;
    }
  };

  const updateUser = async (newData: Partial<User>) => {
    if (!user) return;
    
    try {
      const updated = { ...user, ...newData };
      await AsyncStorage.setItem("user", JSON.stringify(updated));
      setUser(updated);
      console.log("✏️ USUARIO ACTUALIZADO:", updated);
    } catch (error) {
      console.error("❌ ERROR AL ACTUALIZAR USUARIO:", error);
      throw error;
    }
  };

  const loginWithGoogle = async (): Promise<User> => {
    try {
      setLoading(true);
      
      console.log("🔄 INICIANDO LOGIN CON GOOGLE...");
      const result = await promptAsync();
      
      console.log("🔑 RESULTADO DE GOOGLE:", result);

      if (result.type !== 'success') {
        throw new Error('Usuario canceló el login');
      }

      if (!result.authentication?.accessToken) {
        throw new Error('No se pudo obtener el token de acceso');
      }

      console.log("📡 OBTENIENDO INFO DEL USUARIO...");
      const userResponse = await fetch('https://www.googleapis.com/userinfo/v2/me', {
        headers: { 
          Authorization: `Bearer ${result.authentication.accessToken}`,
          Accept: 'application/json',
        },
      });

      if (!userResponse.ok) {
        throw new Error('Error al obtener información del usuario de Google');
      }

      const userInfo = await userResponse.json();
      console.log("✅ INFO DE GOOGLE OBTENIDA:", userInfo);

      const googleData = {
        googleId: userInfo.id,
        email: userInfo.email,
        nombre: userInfo.name,
        foto: userInfo.picture,
        idToken: result.authentication.accessToken,
      };

      console.log('📦 DATOS ENVIADOS AL BACKEND:', googleData);
      const { data } = await axios.post(`${API_URL}/usuarios/google-auth`, googleData);

      if (data.ok) {
        console.log("🎉 LOGIN EXITOSO:", data.user);
        await login(data.user);
        return data.user;
      } else {
        throw new Error(data.message || 'Error en login con Google');
      }
    } catch (error: any) {
      console.error('❌ ERROR GOOGLE SIGN-IN:', error);
      throw new Error(error.message || 'Error al iniciar sesión con Google');
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthContext.Provider value={{ 
      user, 
      login, 
      logout, 
      updateUser, 
      loginWithGoogle,
      loading,
      initialized
    }}>
      {children}
    </AuthContext.Provider>
  );
};