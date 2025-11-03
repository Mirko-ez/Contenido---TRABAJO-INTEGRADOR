import React, { useState, useContext } from "react";
import { 
  View, 
  Text, 
  TextInput, 
  TouchableOpacity, 
  ImageBackground // 👈 AGREGAR ESTO
} from "react-native";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { styles } from "../styles/RegisterStyles";
import { formStyles } from "../styles/CommonFormStyles";
import { API_URL } from "../../config";

export default function RegisterScreen({ navigation }: any) {
  const { login } = useContext(AuthContext);

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rol, setRol] = useState<"usuario" | "autor">("usuario");

  // Errores individuales
  const [errNombre, setErrNombre] = useState("");
  const [errEmail, setErrEmail] = useState("");
  const [errPass, setErrPass] = useState("");
  const [errGeneral, setErrGeneral] = useState("");

  const validar = () => {
    let ok = true;
    setErrNombre(""); setErrEmail(""); setErrPass(""); setErrGeneral("");

    const soloLetras = /^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/;
    const soloGmail = /^[a-zA-Z0-9._%+-]+@gmail\.com$/;

    if (!nombre.trim()) { setErrNombre("El nombre es obligatorio."); ok = false; }
    else if (!soloLetras.test(nombre.trim())) { setErrNombre("Solo se permiten letras."); ok = false; }

    if (!email.trim()) { setErrEmail("El correo es obligatorio."); ok = false; }
    else if (!soloGmail.test(email.trim())) { setErrEmail("Debe ser un Gmail válido."); ok = false; }

    if (!password) { setErrPass("La contraseña es obligatoria."); ok = false; }
    else if (password.length < 4) { setErrPass("Debe tener mínimo 4 caracteres."); ok = false; }

    return ok;
  };

  const handleRegister = async () => {
    if (!validar()) {
      setErrGeneral("Credenciales inválidas.");
      return;
    }

    try {
      const { data } = await axios.post(`${API_URL}/usuarios/registro`, {
        nombre, email, password, rol
      });

      if (!data.ok) {
        if (data.message.includes("registrado")) {
          setErrEmail("El correo ya está registrado.");
        } else {
          setErrGeneral("Error al registrar usuario.");
        }
        return;
      }

      // ✅ Registro exitoso → iniciar sesión automáticamente
      const { data: loginData } = await axios.post(`${API_URL}/usuarios/login`, {
        email, password,
      });

      if (loginData.ok) {
        await login(loginData.user);
        const userRol = loginData.user.rol;
        if (userRol === "autor") navigation.reset({ index: 0, routes: [{ name: "Autor" }] });
        else if (userRol === "bibliotecario") navigation.reset({ index: 0, routes: [{ name: "Bibliotecario" }] });
        else navigation.reset({ index: 0, routes: [{ name: "Usuario" }] });
      }

    } catch (e) {
      console.error(e);
      setErrGeneral("Error de conexión con el servidor.");
    }
  };

  return (
    <ImageBackground 
      source={require('../assets/bibliotecavirtual.gif')} // 👈 MISMO GIF DE FONDO
      style={styles.background}
      resizeMode="cover"
    >
      {/* 👇 CONTENEDOR TRANSPARENTE COMO EL LOGIN */}
      <View style={styles.container}>
        <Text style={styles.title}>Crear Cuenta 📚</Text>

        <TextInput
          style={styles.input}
          placeholder="Nombre"
          value={nombre}
          onChangeText={(t) => { setNombre(t); setErrNombre(""); }}
        />
        {!!errNombre && <Text style={formStyles.errorText}>{errNombre}</Text>}

        <TextInput
          style={styles.input}
          placeholder="Correo Gmail"
          value={email}
          onChangeText={(t) => { setEmail(t); setErrEmail(""); }}
          autoCapitalize="none"
          keyboardType="email-address"
        />
        {!!errEmail && <Text style={formStyles.errorText}>{errEmail}</Text>}

        <TextInput
          style={styles.input}
          placeholder="Contraseña"
          value={password}
          onChangeText={(t) => { setPassword(t); setErrPass(""); }}
          secureTextEntry
        />
        {!!errPass && <Text style={formStyles.errorText}>{errPass}</Text>}

        {/* Botones para elegir rol */}
        <View style={styles.roleContainer}>
          <TouchableOpacity
            style={[styles.roleButton, rol === "usuario" && styles.roleSelected]}
            onPress={() => setRol("usuario")}
          >
            <Text style={[styles.roleText, rol === "usuario" && styles.roleTextSelected]}>
              Usuario
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[styles.roleButton, rol === "autor" && styles.roleSelected]}
            onPress={() => setRol("autor")}
          >
            <Text style={[styles.roleText, rol === "autor" && styles.roleTextSelected]}>
              Autor
            </Text>
          </TouchableOpacity>
        </View>

        {/* Error general */}
        {!!errGeneral && <Text style={formStyles.errorText}>{errGeneral}</Text>}

        <TouchableOpacity style={styles.button} onPress={handleRegister}>
          <Text style={styles.buttonText}>Registrarme</Text>
        </TouchableOpacity>

        <TouchableOpacity onPress={() => navigation.navigate("Login")}>
          <Text style={styles.link}>¿Ya tenés cuenta? Iniciá sesión</Text>
        </TouchableOpacity>
      </View>
    </ImageBackground>
  );
}