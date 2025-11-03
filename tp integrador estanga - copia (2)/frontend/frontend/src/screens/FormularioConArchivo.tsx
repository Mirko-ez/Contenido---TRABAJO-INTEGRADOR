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
import * as DocumentPicker from "expo-document-picker";
import * as ImagePicker from "expo-image-picker";
import axios from "axios";
import { API_URL } from "../../config";
import { styles } from "../styles/AgregarLibroStyles";

export default function FormularioConArchivo({ user, navigation, onCambiarModo }: any) {
  const [titulo, setTitulo] = useState("");
  const [archivo, setArchivo] = useState<any>(null);
  const [imagen, setImagen] = useState<string | null>(null);
  const [imagenFile, setImagenFile] = useState<any>(null);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);

  const seleccionarArchivo = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: [
          "application/pdf",
          "text/plain", 
          "application/msword",
          "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
        ],
        copyToCacheDirectory: true,
      });

      if (result.canceled) return;
      
      const file = result.assets[0];
      setArchivo(file);
      
    } catch (error) {
      console.error("Error al seleccionar archivo:", error);
      Alert.alert("Error", "No se pudo seleccionar el archivo");
    }
  };

  const seleccionarImagen = async () => {
    const result = await ImagePicker.launchImageLibraryAsync({
      mediaTypes: ImagePicker.MediaTypeOptions.Images,
      quality: 0.7,
      allowsEditing: true,
      aspect: [3, 4],
    });

    if (!result.canceled) {
      setImagen(result.assets[0].uri);
      setImagenFile({
        uri: result.assets[0].uri,
        type: 'image/jpeg',
        name: `portada_${Date.now()}.jpg`
      });
      console.log("🖼️ IMAGEN SELECCIONADA:", result.assets[0]);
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

    if (!archivo) {
      setError("Debes seleccionar un archivo.");
      setCargando(false);
      return;
    }

    try {
      // 🟢 DEBUG DETALLADO DEL FORM DATA
      console.log("📤 PREPARANDO FORM DATA...");
      console.log("📝 Título:", titulo);
      console.log("🖼️ Imagen File:", imagenFile);
      console.log("📄 Archivo:", archivo);
      
      const formData = new FormData();
      
      // Agregar campos de texto
      formData.append('titulo', titulo.trim());
      formData.append('contenido', "Contenido en archivo adjunto");
      formData.append('autor_id', user?.id);
      formData.append('tipoArchivo', archivo.mimeType);
      formData.append('tieneArchivo', 'true');
      
      // 🟢 AGREGAR ARCHIVO PDF/DOC
      if (archivo) {
        const archivoParaSubir = {
          uri: archivo.uri,
          type: archivo.mimeType || 'application/pdf',
          name: archivo.name || 'documento.pdf'
        };
        console.log("📄 Archivo para subir:", archivoParaSubir);
        formData.append('archivo', archivoParaSubir as any);
      }
      
      // 🟢 AGREGAR IMAGEN COMO ARCHIVO
      if (imagenFile) {
        console.log("🖼️ Imagen para subir:", imagenFile);
        formData.append('imagen', imagenFile as any);
      }

      // 🟢 VERIFICAR FORM DATA
      console.log("✅ FORM DATA CREADO, ENVIANDO...");
      
      // 🟢 INTENTAR PRIMERO CON EL NUEVO ENDPOINT
      console.log("🔗 URL:", `${API_URL}/libros/crear-con-archivo`);
      
      const response = await axios.post(`${API_URL}/libros/crear-con-archivo`, formData, {
        headers: {
          'Content-Type': 'multipart/form-data',
        },
        timeout: 30000, // 30 segundos timeout
      });
      
      console.log("✅ RESPUESTA DEL SERVIDOR:", response.data);
      
      if (response.data.ok) {
        console.log("🎉 LIBRO CREADO EXITOSAMENTE");
        console.log("🖼️ IMAGEN GUARDADA:", response.data.libro?.imagen);
        Alert.alert("Éxito", "Libro enviado para revisión del bibliotecario.");
        navigation.goBack();
      } else {
        Alert.alert("Error", response.data.message || "No se pudo subir el libro.");
      }
    } catch (error: any) {
      console.error("❌ ERROR EN SUBIDA:", error);
      console.error("❌ RESPONSE DATA:", error.response?.data);
      console.error("❌ RESPONSE STATUS:", error.response?.status);
      console.error("❌ ERROR MESSAGE:", error.message);
      
      // 🟢 INTENTAR CON EL MÉTODO ANTIGUO
      console.log("🔄 INTENTANDO MÉTODO ANTIGUO...");
      await intentarMetodoAntiguo();
    } finally {
      setCargando(false);
    }
  };

  const intentarMetodoAntiguo = async () => {
    try {
      const data = {
        titulo: titulo.trim(),
        contenido: "Contenido en archivo adjunto",
        autor_id: user?.id,
        tipoArchivo: archivo.mimeType,
        imagen: imagen,
        tieneArchivo: true,
      };

      console.log("🔄 ENVIANDO CON MÉTODO ANTIGUO...");
      const response = await axios.post(`${API_URL}/libros/crear`, data);
      
      if (response.data.ok) {
        Alert.alert("Éxito", "Libro enviado (pero la imagen puede perderse al reiniciar).");
        navigation.goBack();
      } else {
        Alert.alert("Error", response.data.message || "No se pudo subir el libro.");
      }
    } catch (error: any) {
      console.error("❌ ERROR CON MÉTODO ANTIGUO:", error);
      Alert.alert("Error", "No se pudo subir el libro con ningún método.");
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

      <View style={{ width: "100%", marginVertical: 10 }}>
        <Text style={{ fontWeight: "bold", marginBottom: 5, color: "#333" }}>
          Archivo del libro *
        </Text>
        
        {archivo ? (
          <View style={styles.contenedorArchivo}>
            <Text style={styles.textoArchivo}>✅ Archivo seleccionado</Text>
            <Text style={styles.infoArchivo}>📄 {archivo.name}</Text>
            <Text style={styles.detalleArchivo}>
              📊 Tipo: {archivo.mimeType || "Desconocido"}
            </Text>
          </View>
        ) : (
          <Text style={{ color: "red", fontStyle: "italic", marginBottom: 10 }}>
            ⚠️ Debes seleccionar un archivo
          </Text>
        )}
        
        <TouchableOpacity 
          style={styles.button} 
          onPress={seleccionarArchivo}
          disabled={cargando}
        >
          <Text style={styles.buttonText}>
            {archivo ? "📎 Cambiar archivo" : "📎 Seleccionar archivo"}
          </Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={[styles.button, { backgroundColor: "#6c757d", marginTop: 5 }]} 
          onPress={onCambiarModo}
          disabled={cargando}
        >
          <Text style={styles.buttonText}>📝 Cambiar a escribir contenido</Text>
        </TouchableOpacity>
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
            <Text style={{ fontSize: 12, color: "#666", marginTop: 2 }}>
              🟢 Intentando subir al servidor...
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