import React, { useContext, useState } from "react";
import {
  View,
  Text,
  Image,
  TextInput,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import axios from "axios";
import { API_URL } from "../../config";
import { AuthContext } from "../context/AuthContext";
import { styles } from "../styles/PerfilStyles";

export default function PerfilScreen({ navigation }: any) {
  const { user, updateUser } = useContext(AuthContext);
  const [nombre, setNombre] = useState(user?.nombre || "");
  const [previewFoto, setPreviewFoto] = useState<string | null>(
    user?.foto || null
  );
  const [subiendo, setSubiendo] = useState(false);

  const mostrarInfoFormatos = () => {
    Alert.alert(
      "📋 Formatos de imagen permitidos",
      "Para tu foto de perfil puedes usar:\n\n" +
      "✅ JPEG - Formato recomendado\n" +
      "✅ PNG - Con transparencia\n\n" +
      "❌ GIF - No permitido (archivos muy grandes)\n\n" +
      "Tamaño máximo: 1MB\n" +
      "Resolución recomendada: 500x500 px",
      [
        { 
          text: "Entendido", 
          style: "default"
        }
      ]
    );
  };

  const elegirImagen = async () => {
    // Pedir permisos primero
    const perm = await ImagePicker.requestMediaLibraryPermissionsAsync();
    if (!perm.granted) {
      Alert.alert("Permiso requerido", "Dale acceso a tus fotos para continuar.");
      return;
    }

    // Abrir selector de imágenes directamente
    const res = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      base64: true,
      quality: 0.5,
    });

    if (res.canceled) return;

    const asset = res.assets[0];
    
    // 🟢 BLOQUEAR GIFs
    if (asset.mimeType === 'image/gif') {
      Alert.alert(
        "❌ Formato GIF no permitido",
        "Los archivos GIF no están permitidos como foto de perfil porque:\n\n" +
        "• Son demasiado grandes en tamaño de archivo\n" +
        "• Pueden afectar el rendimiento de la aplicación\n\n" +
        "Por favor elige una imagen JPEG o PNG.",
        [
          { 
            text: "Ver formatos permitidos", 
            onPress: mostrarInfoFormatos 
          },
          { 
            text: "Entendido", 
            style: "cancel" 
          }
        ]
      );
      return;
    }

    // 🟢 LIMITAR TAMAÑO DE BASE64 (1MB máximo)
    if (asset.base64 && asset.base64.length > 1000000) {
      Alert.alert(
        "📸 Imagen muy grande",
        "La imagen seleccionada es demasiado grande (máximo 1MB).\n\n" +
        "Recomendaciones:\n" +
        "• Elige una imagen con menos calidad\n" +
        "• Recorta la imagen si es muy grande\n" +
        "• Usa formato JPEG en lugar de PNG",
        [
          { 
            text: "Entendido", 
            style: "default" 
          }
        ]
      );
      return;
    }

    // Si pasa todas las validaciones, establecer la imagen
    if (asset.base64) {
      const dataUrl = `data:${asset.mimeType || "image/jpeg"};base64,${asset.base64}`;
      setPreviewFoto(dataUrl);
    } else if (asset.uri) {
      setPreviewFoto(asset.uri);
    }
  };

  const guardarCambios = async () => {
    if (!user) return;

    if (!nombre.trim()) {
      Alert.alert("Validación", "El nombre no puede estar vacío.");
      return;
    }

    setSubiendo(true);
    try {
      const payload = {
        nombre: nombre.trim(),
        foto: previewFoto || null,
      };

      console.log("📤 Enviando perfil...", {
        nombre: nombre.trim(),
        fotoTamaño: previewFoto ? previewFoto.length : 0,
        fotoTipo: previewFoto ? previewFoto.substring(0, 20) : "sin foto"
      });

      const { data } = await axios.put(`${API_URL}/usuarios/${user.id}`, payload);

      if (data.ok) {
        if (data.user) {
          await updateUser(data.user);
        } else {
          await updateUser(payload);
        }
        Alert.alert("✅ Listo", "Perfil actualizado correctamente.");
        navigation.goBack();
      } else {
        Alert.alert("❌ Error", data.message || "No se pudo actualizar el perfil.");
      }
    } catch (e: any) {
      console.error("❌ Error completo:", e);
      console.error("❌ Response:", e.response?.data);
      console.error("❌ Status:", e.response?.status);
      
      // 🟢 MOSTRAR ERROR ESPECÍFICO
      if (e.response?.data?.message) {
        Alert.alert("❌ Error del servidor", e.response.data.message);
      } else if (e.message) {
        Alert.alert("❌ Error", e.message);
      } else {
        Alert.alert("❌ Error", "No se pudo conectar al servidor.");
      }
    } finally {
      setSubiendo(false);
    }
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.select({ ios: "padding", android: undefined })}
      style={styles.container}
    >
      {/* 👇 BOTÓN VOLVER IDÉNTICO AL DE AGREGAR LIBRO */}
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backButtonText}>⬅ Volver</Text>
      </TouchableOpacity>

      <ScrollView 
        style={{ width: "100%" }} 
        contentContainerStyle={{ alignItems: "center", paddingBottom: 20 }}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.formContainer}>
          <Text style={styles.title}>Mi Perfil</Text>

          {/* Avatar - AHORA SÍ FUNCIONA DIRECTAMENTE */}
          <TouchableOpacity onPress={elegirImagen} activeOpacity={0.8}>
            {previewFoto ? (
              <Image source={{ uri: previewFoto }} style={styles.avatar} />
            ) : (
              <View style={styles.avatarPlaceholder}>
                <Text style={styles.avatarEmoji}>👤</Text>
              </View>
            )}
          </TouchableOpacity>
          <Text style={{ textAlign: "center", color: "#666", marginBottom: 10, fontSize: 12 }}>
            Toca la imagen para cambiar la foto de perfil
          </Text>
          
          {/* Información sobre formatos */}
          <TouchableOpacity 
            onPress={mostrarInfoFormatos}
            style={{ 
              padding: 8, 
              backgroundColor: '#f0f8ff', 
              borderRadius: 8, 
              marginBottom: 15,
              borderWidth: 1,
              borderColor: '#d0e8ff'
            }}
          >
            <Text style={{ 
              textAlign: "center", 
              color: "#0066cc", 
              fontSize: 11,
              fontWeight: '500'
            }}>
              ⓘ Formatos permitidos: JPEG, PNG (Máx. 1MB) - ❌ GIF no permitido
            </Text>
          </TouchableOpacity>

          {/* Nombre */}
          <Text style={styles.label}>Nombre</Text>
          <TextInput
            style={styles.input}
            placeholder="Tu nombre completo"
            value={nombre}
            onChangeText={setNombre}
            editable={!subiendo}
          />

          {/* Email (solo lectura) */}
          <Text style={styles.label}>Email</Text>
          <Text style={styles.readonly}>{user?.email}</Text>

          {/* Rol (solo lectura) */}
          <Text style={styles.label}>Rol</Text>
          <Text style={styles.readonly}>
            {user?.rol === "autor" ? "✍️ Autor" : 
             user?.rol === "bibliotecario" ? "📚 Bibliotecario" : 
             "👤 Usuario"}
          </Text>

          {/* Botón Guardar */}
          <TouchableOpacity
            style={styles.saveBtn}
            onPress={guardarCambios}
            disabled={subiendo}
          >
            {subiendo ? (
              <ActivityIndicator color="#fff" />
            ) : (
              <Text style={styles.saveTxt}>💾 Guardar Cambios</Text>
            )}
          </TouchableOpacity>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}