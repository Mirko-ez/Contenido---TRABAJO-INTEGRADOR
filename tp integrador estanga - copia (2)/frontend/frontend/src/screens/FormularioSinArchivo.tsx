import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  Image,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import axios from "axios";
import { API_URL } from "../../config";
import { styles } from "../styles/AgregarLibroStyles";

export default function FormularioSinArchivo({ user, navigation }: any) {
  const [titulo, setTitulo] = useState("");
  const [contenido, setContenido] = useState("");
  const [imagen, setImagen] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const seleccionarImagen = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
    });

    if (!result.canceled) {
      setImagen(result.assets[0].uri);
    }
  };

  const handleSubir = async () => {
    setError("");
    setCargando(true);

    if (!titulo.trim()) {
      setError("El título es obligatorio.");
      setCargando(false);
      return;
    }

    if (!imagen) {
      setError("La imagen de portada es obligatoria.");
      setCargando(false);
      return;
    }

    if (!contenido.trim()) {
      setError("El contenido es obligatorio.");
      setCargando(false);
      return;
    }

    if (contenido.length < 200) {
      setError(`El contenido debe tener al menos 200 caracteres. Actual: ${contenido.length}`);
      setCargando(false);
      return;
    }

    try {
      const data = {
        titulo: titulo.trim(),
        contenido: contenido.trim(),
        autor_id: user?.id,
        tipoArchivo: "texto",
        imagen: imagen,
        tieneArchivo: false,
      };

      const response = await axios.post(`${API_URL}/libros/crear`, data);
      
      if (response.data.ok) {
        Alert.alert("Éxito", "Libro enviado para revisión del bibliotecario.");
        navigation.goBack();
      } else {
        Alert.alert("Error", response.data.message || "No se pudo subir el libro.");
      }
    } catch (error: any) {
      console.error("❌ Error al subir libro:", error);
      Alert.alert("Error", "No se pudo subir el libro. Verifica tu conexión.");
    } finally {
      setCargando(false);
    }
  };

  return (
    <ScrollView style={{ width: "100%" }} contentContainerStyle={{ paddingBottom: 20 }}>
      <TextInput
        style={styles.input}
        placeholder="Título del libro *"
        value={titulo}
        onChangeText={setTitulo}
        editable={!cargando}
      />

      <View style={{ width: "100%" }}>
        <Text style={{ fontWeight: "bold", marginBottom: 5, color: "#333" }}>
          Contenido del libro * (mínimo 200 caracteres)
        </Text>
        
        <TextInput
          style={[
            styles.textArea, 
            { 
              borderColor: contenido.length >= 200 ? "green" : contenido.length > 0 ? "orange" : "#ccc",
              height: 200,
            }
          ]}
          placeholder="Escribe el contenido completo de tu libro aquí..."
          multiline
          value={contenido}
          onChangeText={setContenido}
          textAlignVertical="top"
          scrollEnabled={true}
          editable={!cargando}
        />
        
        <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 5 }}>
          <Text style={{ 
            color: contenido.length >= 200 ? "green" : "orange",
            fontSize: 12 
          }}>
            {contenido.length >= 200 ? "✅ Mínimo alcanzado" : `Faltan ${200 - contenido.length} caracteres`}
          </Text>
          <Text style={{ fontSize: 12, color: "#666" }}>
            Total: {contenido.length} caracteres
          </Text>
        </View>
      </View>

      <View style={{ width: "100%", marginVertical: 10 }}>
        <Text style={{ fontWeight: "bold", marginBottom: 5 }}>
          Imagen de portada *
        </Text>
        {imagen ? (
          <View style={{ alignItems: "center" }}>
            <Image 
              source={{ uri: imagen }} 
              style={styles.imagePreview}
              resizeMode="cover"
            />
            <Text style={{ color: "green", marginTop: 5 }}>
              ✅ Imagen seleccionada
            </Text>
          </View>
        ) : (
          <Text style={{ color: "red", fontStyle: "italic" }}>
            ⚠️ Debes seleccionar una imagen de portada
          </Text>
        )}
        
        <TouchableOpacity 
          style={[styles.button, { marginTop: 10 }]} 
          onPress={seleccionarImagen}
          disabled={cargando}
        >
          <Text style={styles.buttonText}>
            {imagen ? "🖼️ Cambiar imagen" : "🖼️ Subir imagen"}
          </Text>
        </TouchableOpacity>
      </View>

      {!!error && <Text style={styles.error}>{error}</Text>}

      <TouchableOpacity
        style={[
          styles.button, 
          { 
            marginTop: 20,
            backgroundColor: cargando ? "#6c757d" : "#28a745",
          }
        ]}
        onPress={handleSubir}
        disabled={cargando}
      >
        <Text style={styles.buttonText}>
          {cargando ? "⏳ Enviando..." : "📤 Enviar libro"}
        </Text>
      </TouchableOpacity>
    </ScrollView>
  );
}