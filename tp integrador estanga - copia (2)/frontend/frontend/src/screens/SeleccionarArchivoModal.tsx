import React, { useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  Modal,
  Alert,
  ActivityIndicator,
} from "react-native";
import * as DocumentPicker from "expo-document-picker";
import { styles } from "../styles/AgregarLibroStyles";

export default function SeleccionarArchivoModal({ visible, onClose, onArchivoSeleccionado }: any) {
  const [cargando, setCargando] = useState(false);

  const seleccionarArchivo = async () => {
    setCargando(true);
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

      if (result.canceled) {
        onClose();
        return;
      }
      
      const file = result.assets[0];
      onArchivoSeleccionado(file);
      
    } catch (error) {
      console.error("Error al seleccionar archivo:", error);
      Alert.alert("Error", "No se pudo seleccionar el archivo");
      onClose();
    } finally {
      setCargando(false);
    }
  };

  return (
    <Modal
      animationType="slide"
      transparent={true}
      visible={visible}
      onRequestClose={onClose}
    >
      <View style={{
        flex: 1,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        justifyContent: "center",
        alignItems: "center",
        padding: 20,
      }}>
        <View style={{
          backgroundColor: "white",
          borderRadius: 16,
          padding: 24,
          width: "90%",
          maxWidth: 400,
          alignItems: "center",
        }}>
          <Text style={{
            fontSize: 20,
            fontWeight: "bold",
            color: "#333",
            marginBottom: 16,
            textAlign: "center",
          }}>
            📎 Seleccionar archivo
          </Text>
          
          <Text style={{
            fontSize: 16,
            color: "#666",
            textAlign: "center",
            marginBottom: 24,
            lineHeight: 22,
          }}>
            Selecciona un archivo PDF, Word o TXT que contenga el libro.
          </Text>

          {cargando ? (
            <View style={{ alignItems: "center", padding: 20 }}>
              <ActivityIndicator size="large" color="#007bff" />
              <Text style={{ marginTop: 10, color: "#666" }}>Cargando...</Text>
            </View>
          ) : (
            <View style={{ width: "100%", gap: 10 }}>
              <TouchableOpacity 
                style={[styles.button, { backgroundColor: "#007bff" }]}
                onPress={seleccionarArchivo}
              >
                <Text style={styles.buttonText}>📁 Abrir selector de archivos</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.button, { backgroundColor: "#6c757d" }]}
                onPress={onClose}
              >
                <Text style={styles.buttonText}>❌ Cancelar</Text>
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
    </Modal>
  );
}