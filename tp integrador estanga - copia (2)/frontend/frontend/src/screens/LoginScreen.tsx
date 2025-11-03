import React, { useContext, useState, useEffect } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  Alert, 
  ActivityIndicator,
  ImageBackground
} from "react-native";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { styles } from "../styles/LoginStyles";
import { formStyles } from "../styles/CommonFormStyles";
import { API_URL } from "../../config";

export default function LoginScreen({ navigation }: any) {
  const { login, loginWithGoogle, loading } = useContext(AuthContext);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errEmail, setErrEmail] = useState("");
  const [errPass, setErrPass] = useState("");

  // 👇 EFECTO PARA TÍTULO FIJO "BibliotecaVirtual"
  useEffect(() => {
    const updateTitle = () => {
      if (typeof document !== 'undefined') {
        document.title = "BibliotecaVirtual";
      }
    };
    
    updateTitle();
    // Forzar actualización cada segundo por si React Navigation lo cambia
    const interval = setInterval(updateTitle, 1000);
    
    return () => clearInterval(interval);
  }, []);

  // ✅ Validaciones básicas
  const validar = () => {
    let ok = true;
    setErrEmail("");
    setErrPass("");

    if (!email.trim()) {
      setErrEmail("El correo es obligatorio.");
      ok = false;
    }
    if (!password) {
      setErrPass("La contraseña es obligatoria.");
      ok = false;
    }

    return ok;
  };

  // ✅ Manejar inicio de sesión normal
  const handleLogin = async () => {
    if (!validar()) {
      Alert.alert("Error", "Completa todos los campos correctamente.");
      return;
    }

    try {
      const { data } = await axios.post(`${API_URL}/usuarios/login`, {
        email,
        password,
      });

      if (data.ok) {
        await login(data.user);
        redirectByRole(data.user.rol);
      } else {
        Alert.alert(
          "Credenciales inválidas",
          data.message || "Usuario o contraseña incorrectos."
        );
      }
    } catch (error) {
      console.error(error);
      Alert.alert("Error", "No se pudo conectar al servidor.");
    }
  };

  // ✅ Manejar inicio de sesión con Google - CON DEBUG
  const handleGoogleLogin = async () => {
    console.log("🎯 BOTÓN GOOGLE PRESIONADO");
    
    try {
      console.log("🔄 INICIANDO LOGIN CON GOOGLE...");
      const user = await loginWithGoogle();
      console.log("✅ LOGIN EXITOSO:", user);
      
      if (user) {
        console.log("🔄 REDIRIGIENDO A:", user.rol);
        redirectByRole(user.rol);
      }
    } catch (error: any) {
      console.log("❌ ERROR EN GOOGLE LOGIN:", error);
      console.log("🔍 Código de error:", error.code);
      console.log("🔍 Mensaje de error:", error.message);
      Alert.alert("Error Google", error.message || "Error al iniciar sesión con Google");
    }
  };

  // ✅ Redirigir según el rol
  const redirectByRole = (rol: string) => {
    if (rol === "autor") {
      navigation.reset({ index: 0, routes: [{ name: "Autor" }] });
    } else if (rol === "bibliotecario") {
      navigation.reset({ index: 0, routes: [{ name: "Bibliotecario" }] });
    } else {
      navigation.reset({ index: 0, routes: [{ name: "Usuario" }] });
    }
  };

  return (
    <ImageBackground 
      source={require('../assets/bibliotecavirtual.gif')}
      style={styles.background}
      resizeMode="cover"
    >
      {/* 👇 CONTENEDOR COMPACTO COMO EL DE REGISTRO */}
      <View style={styles.container}>
        <Text style={styles.title}>Iniciar sesión 🔐</Text>

        <TextInput
          style={styles.input}
          placeholder="Correo Gmail"
          value={email}
          onChangeText={(t) => {
            setEmail(t);
            setErrEmail("");
          }}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        {!!errEmail && <Text style={formStyles.errorText}>{errEmail}</Text>}

        <TextInput
          style={styles.input}
          placeholder="Contraseña"
          value={password}
          onChangeText={(t) => {
            setPassword(t);
            setErrPass("");
          }}
          secureTextEntry
        />
        {!!errPass && <Text style={formStyles.errorText}>{errPass}</Text>}

        <TouchableOpacity 
          style={styles.button} 
          onPress={handleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.buttonText}>Entrar</Text>
          )}
        </TouchableOpacity>

        {/* 👇 BOTÓN DE GOOGLE */}
        <TouchableOpacity 
          style={styles.googleButton}
          onPress={handleGoogleLogin}
          disabled={loading}
        >
          {loading ? (
            <ActivityIndicator color="#fff" />
          ) : (
            <Text style={styles.googleButtonText}>Iniciar con Google</Text>
          )}
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Register")}>
          <Text style={styles.link}>¿No tenés cuenta? Crear una</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}