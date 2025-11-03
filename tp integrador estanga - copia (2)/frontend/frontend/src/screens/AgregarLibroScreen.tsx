import React, { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  Alert,
  ScrollView,
  Image,
  Modal,
} from "react-native";
import * as ImagePicker from "expo-image-picker";
import * as DocumentPicker from "expo-document-picker";
import { API_URL } from "../../config";
import { AuthContext } from "../context/AuthContext";
import { styles } from "../styles/AgregarLibroStyles";
import SeleccionarArchivoModal from "./SeleccionarArchivoModal";

export default function AgregarLibroScreen({ navigation }: any) {
  const { user } = useContext(AuthContext);
  const [titulo, setTitulo] = useState("");
  const [contenido, setContenido] = useState("");
  const [imagen, setImagen] = useState<string | null>(null);
  const [archivo, setArchivo] = useState<any>(null);
  const [error, setError] = useState("");
  const [cargando, setCargando] = useState(false);
  
  const [modalArchivoVisible, setModalArchivoVisible] = useState(false);

  const seleccionarImagen = async () => {
    try {
      const result = await ImagePicker.launchImageLibraryAsync({
        mediaTypes: ["images"],
        quality: 0.7,
        allowsEditing: true,
        aspect: [3, 4],
      });

      if (!result.canceled && result.assets[0]) {
        setImagen(result.assets[0].uri);
      }
    } catch (error) {
      console.error("Error seleccionando imagen:", error);
      Alert.alert("Error", "No se pudo seleccionar la imagen");
    }
  };

  const seleccionarArchivo = async () => {
    try {
      const result = await DocumentPicker.getDocumentAsync({
        type: ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document", "text/plain"],
        copyToCacheDirectory: true,
      });

      if (result.canceled) return;

      const file = result.assets[0];
      setArchivo(file);
      setContenido(""); // Limpiar contenido de texto
      setModalArchivoVisible(false);
      
      Alert.alert("✅ Archivo seleccionado", `Archivo: ${file.name}\nTipo: ${file.mimeType}`);
    } catch (error) {
      console.error("Error seleccionando archivo:", error);
      Alert.alert("Error", "No se pudo seleccionar el archivo");
    }
  };

  const quitarArchivo = () => {
    setArchivo(null);
  };

  const handleSubir = async () => {
    setError("");
    setCargando(true);

    // Validaciones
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

    if (!archivo && !contenido.trim()) {
      setError("Debes escribir el contenido O subir un archivo.");
      setCargando(false);
      return;
    }

    if (!archivo && contenido.trim() && contenido.length < 200) {
      setError(`El contenido debe tener al menos 200 caracteres. Actual: ${contenido.length}`);
      setCargando(false);
      return;
    }

    try {
      // 🟢 CREAR FORM DATA CON ARCHIVO
      const formData = new FormData();
      formData.append('titulo', titulo.trim());
      formData.append('contenido', archivo ? "Contenido en archivo adjunto" : contenido.trim());
      formData.append('autor_id', user?.id?.toString() || '1');
      formData.append('tipoArchivo', archivo ? archivo.mimeType : "texto");
      formData.append('tieneArchivo', archivo ? 'true' : 'false');
      
      // 🟢 AGREGAR IMAGEN
      if (imagen) {
        const response = await fetch(imagen);
        const blob = await response.blob();
        const archivoImagen = new File([blob], 'portada.jpg', { type: 'image/jpeg' });
        formData.append('imagen', archivoImagen);
      }

      // 🟢 AGREGAR ARCHIVO (PDF/Word/TXT)
      if (archivo) {
        const response = await fetch(archivo.uri);
        const blob = await response.blob();
        const archivoDoc = new File([blob], archivo.name, { type: archivo.mimeType });
        formData.append('archivo', archivoDoc);
      }

      console.log("📤 Enviando libro con archivo al servidor...");

      const response = await fetch(`${API_URL}/libros/crear-con-archivo`, {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();
      
      console.log("📨 Respuesta del servidor:", data);
      
      if (data.ok) {
        Alert.alert("✅ Éxito", "Libro enviado para revisión del bibliotecario.");
        // Limpiar formulario
        setTitulo("");
        setContenido("");
        setImagen(null);
        setArchivo(null);
        navigation.goBack();
      } else {
        Alert.alert("❌ Error", data.message || "Error al subir el libro");
      }
    } catch (error: any) {
      console.error("❌ Error completo:", error);
      Alert.alert("❌ Error de conexión", "No se pudo conectar con el servidor: " + error.message);
    } finally {
      setCargando(false);
    }
  };

  return (
    <View style={styles.container}>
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
          <Text style={styles.title}>Agregar nuevo libro 📖</Text>

          <TextInput
            style={styles.input}
            placeholder="Título del libro *"
            value={titulo}
            onChangeText={setTitulo}
            editable={!cargando}
          />

          <View style={{ width: "100%" }}>
            <Text style={{ fontWeight: "bold", marginBottom: 8, color: "#333", fontSize: 16 }}>
              {archivo ? "Archivo del libro" : "Contenido del libro *"}
            </Text>
            
            {archivo ? (
              <View style={styles.contenedorArchivo}>
                <Text style={styles.textoArchivo}>✅ Archivo seleccionado</Text>
                <Text style={styles.infoArchivo}>📄 {archivo.name}</Text>
                <Text style={styles.detalleArchivo}>
                  📊 Tipo: {archivo.mimeType || "Desconocido"}
                </Text>
                <TouchableOpacity 
                  style={{ marginTop: 10 }}
                  onPress={quitarArchivo}
                >
                  <Text style={{ color: "#ff4444", fontSize: 12, fontWeight: "bold" }}>
                    🗑️ Quitar archivo
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <>
                <TextInput
                  style={[
                    styles.textArea, 
                    { 
                      borderColor: contenido.length >= 200 ? "#4caf50" : contenido.length > 0 ? "#ff9800" : "#d1d5db",
                    }
                  ]}
                  placeholder="Escribe el contenido completo de tu libro aquí... (mínimo 200 caracteres)"
                  multiline
                  value={contenido}
                  onChangeText={setContenido}
                  textAlignVertical="top"
                  scrollEnabled={true}
                  editable={!cargando}
                />
                
                <View style={styles.characterCounter}>
                  <Text style={{ 
                    color: contenido.length >= 200 ? "#4caf50" : "#ff9800",
                    fontSize: 12,
                    fontWeight: "500"
                  }}>
                    {contenido.length >= 200 ? "✅ Mínimo alcanzado" : `Faltan ${200 - contenido.length} caracteres`}
                  </Text>
                  <Text style={{ fontSize: 12, color: "#666" }}>
                    Total: {contenido.length} caracteres
                  </Text>
                </View>
              </>
            )}
          </View>

          {!archivo && (
            <TouchableOpacity 
              style={[styles.button, { backgroundColor: "#17a2b8" }]} 
              onPress={seleccionarArchivo}
              disabled={cargando}
            >
              <Text style={styles.buttonText}>📎 Subir archivo (PDF/Word/TXT)</Text>
            </TouchableOpacity>
          )}

          <View style={{ width: "100%", marginVertical: 10 }}>
            <Text style={{ fontWeight: "bold", marginBottom: 8, color: "#333", fontSize: 16 }}>
              Imagen de portada *
            </Text>
            {imagen ? (
              <View style={{ alignItems: "center" }}>
                <Image 
                  source={{ uri: imagen }} 
                  style={styles.imagePreview}
                  resizeMode="cover"
                />
                <Text style={{ color: "#4caf50", marginTop: 5, fontWeight: "500" }}>
                  ✅ Imagen seleccionada
                </Text>
              </View>
            ) : (
              <Text style={{ color: "#f44336", fontStyle: "italic", fontSize: 14 }}>
                ⚠️ Debes seleccionar una imagen de portada
              </Text>
            )}
            
            <TouchableOpacity 
              style={[styles.button, { backgroundColor: "#6f42c1" }]} 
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
                backgroundColor: cargando ? "#6c757d" : "#28a745",
                marginTop: 10,
              }
            ]}
            onPress={handleSubir}
            disabled={cargando}
          >
            <Text style={styles.buttonText}>
              {cargando ? "⏳ Enviando..." : "📤 Enviar libro"}
            </Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
}