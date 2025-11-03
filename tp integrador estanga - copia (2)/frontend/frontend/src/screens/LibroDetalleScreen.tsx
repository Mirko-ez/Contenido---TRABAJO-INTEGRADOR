import React, { useContext, useState } from "react";
import { 
  Text, 
  View,
  TouchableOpacity, 
  Modal,
  ActivityIndicator,
  Alert,
  ScrollView,
  Linking
} from "react-native";
import axios from "axios";
import { styles } from "../styles/LibroDetalleStyles";
import { AuthContext } from "../context/AuthContext";
import { API_URL } from "../../config";

export default function LibroDetalleScreen({ route, navigation }: any) {
  const { libro } = route.params;
  const { user } = useContext(AuthContext);
  const esBibliotecario = user?.rol === "bibliotecario";
  
  const [modalVisible, setModalVisible] = useState(false);
  const [modalWordVisible, setModalWordVisible] = useState(false);
  const [loading, setLoading] = useState(false);

  // 🟢 DETERMINAR TIPO DE LIBRO - CORREGIDO
  const esLibroConArchivo = libro?.tieneArchivo === 'true' || libro?.tieneArchivo === true;
  const tieneContenido = libro?.contenido && libro.contenido !== "Contenido en archivo adjunto";

  console.log("📖 Info del libro:", {
    titulo: libro.titulo,
    tieneArchivo: libro.tieneArchivo,
    esLibroConArchivo: esLibroConArchivo,
    tipoArchivo: libro.tipoArchivo,
    archivo_url: libro.archivo_url,
    nombre_archivo: libro.nombre_archivo
  });

  // 🟢 FUNCIONES PARA ARCHIVOS - VERSIÓN MEJORADA
  const verArchivo = async () => {
    try {
      // 🟢 DETECTAR SI ES ARCHIVO WORD - MÁS FORMAS DE DETECCIÓN
      const esWord = 
        libro.tipoArchivo?.includes('word') || 
        libro.tipoArchivo?.includes('msword') ||
        libro.tipoArchivo?.includes('officedocument') ||
        libro.nombre_archivo?.toLowerCase().endsWith('.doc') ||
        libro.nombre_archivo?.toLowerCase().endsWith('.docx') ||
        libro.archivo_url?.toLowerCase().includes('.doc') ||
        libro.archivo_url?.toLowerCase().includes('.docx');

      console.log("🔍 Detección de archivo Word:", {
        tipoArchivo: libro.tipoArchivo,
        nombre_archivo: libro.nombre_archivo,
        archivo_url: libro.archivo_url,
        esWord: esWord
      });

      if (esWord) {
        // 🟢 PARA ARCHIVOS WORD - MOSTRAR MODAL INFORMATIVO
        setModalWordVisible(true);
        return;
      }

      const url = `${API_URL}/libros/ver-archivo/${libro.id}`;
      console.log("🔗 URL para ver archivo:", url);
      
      if (typeof document !== 'undefined') {
        // Para web - abrir en nueva pestaña
        window.open(url, '_blank');
      } else {
        // Para móvil
        const canOpen = await Linking.canOpenURL(url);
        if (canOpen) {
          await Linking.openURL(url);
        } else {
          Alert.alert("Error", "No se puede abrir el archivo en este dispositivo");
        }
      }
    } catch (error) {
      console.error("Error al ver archivo:", error);
      Alert.alert("Error", "No se pudo abrir el archivo");
    }
  };

  const descargarArchivo = async () => {
    try {
      const url = `${API_URL}/libros/descargar-archivo/${libro.id}`;
      console.log("🔗 URL para descargar:", url);
      
      if (typeof document !== 'undefined') {
        // Para web - forzar descarga
        const link = document.createElement('a');
        link.href = url;
        link.download = libro.nombre_archivo || `libro-${libro.id}.pdf`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        Alert.alert("✅ Descarga iniciada", "El archivo se está descargando...");
      } else {
        // Para móvil
        const canOpen = await Linking.canOpenURL(url);
        if (canOpen) {
          await Linking.openURL(url);
          Alert.alert("✅ Descarga iniciada", "El archivo se está descargando...");
        } else {
          Alert.alert("Error", "No se puede descargar el archivo en este dispositivo");
        }
      }
    } catch (error) {
      console.error("Error al descargar archivo:", error);
      Alert.alert("Error", "No se pudo descargar el archivo");
    }
  };

  const handleEliminar = () => {
    setModalVisible(true);
  };

  const confirmarEliminacion = async () => {
    try {
      setLoading(true);
      const resp = await axios.delete(`${API_URL}/libros/${libro.id}`);
      
      if (resp.data?.ok) {
        setModalVisible(false);
        navigation.navigate("Home");
      } else {
        alert(resp.data?.message || "Error al eliminar el libro");
      }
    } catch (error: any) {
      alert("No se pudo eliminar el libro.");
    } finally {
      setLoading(false);
    }
  };

  const cancelarEliminacion = () => {
    setModalVisible(false);
  };

  const handleDescargarWord = () => {
    setModalWordVisible(false);
    descargarArchivo();
  };

  const cancelarWord = () => {
    setModalWordVisible(false);
  };

  return (
    <View style={styles.container}>
      
      {/* MODAL ELIMINACIÓN */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalVisible}
        onRequestClose={cancelarEliminacion}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>¿Eliminar libro?</Text>
            <Text style={styles.modalMessage}>"{libro.titulo}"</Text>
            <Text style={styles.modalWarning}>No se puede deshacer</Text>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={cancelarEliminacion}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, styles.confirmButton]}
                onPress={confirmarEliminacion}
                disabled={loading}
              >
                {loading ? (
                  <ActivityIndicator color="#fff" size="small" />
                ) : (
                  <Text style={styles.confirmButtonText}>Eliminar</Text>
                )}
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* 🟢 MODAL PARA ARCHIVOS WORD */}
      <Modal
        animationType="fade"
        transparent={true}
        visible={modalWordVisible}
        onRequestClose={cancelarWord}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalContainer}>
            <Text style={styles.modalTitle}>📝 Archivo Word</Text>
            <Text style={styles.modalMessage}>
              Los archivos Word (.doc, .docx) se descargan automáticamente para abrirlos con Microsoft Word o Google Docs.
            </Text>
            <Text style={styles.modalWarning}>¿Quieres descargarlo ahora?</Text>
            
            <View style={styles.modalButtons}>
              <TouchableOpacity 
                style={[styles.modalButton, styles.cancelButton]}
                onPress={cancelarWord}
              >
                <Text style={styles.cancelButtonText}>Cancelar</Text>
              </TouchableOpacity>
              
              <TouchableOpacity 
                style={[styles.modalButton, { backgroundColor: "#28A745" }]}
                onPress={handleDescargarWord}
              >
                <Text style={styles.confirmButtonText}>Descargar</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      {/* HEADER SIMPLE */}
      <TouchableOpacity style={styles.backButton} onPress={() => navigation.goBack()}>
        <Text style={styles.backText}>← Volver</Text>
      </TouchableOpacity>

      <Text style={styles.title}>{libro.titulo}</Text>
      {libro.autor && <Text style={styles.author}>Autor: {libro.autor}</Text>}

      {/* CONTENIDO PRINCIPAL */}
      {esLibroConArchivo ? (
        // 🟢 LIBRO CON ARCHIVO - BOTONES FUNCIONALES
        <View style={styles.pdfSection}>
          <Text style={styles.pdfLabel}>📎 Archivo adjunto</Text>
          <Text style={styles.pdfType}>Tipo: {libro.tipoArchivo || "PDF"}</Text>
          {libro.nombre_archivo && (
            <Text style={styles.pdfName}>Archivo: {libro.nombre_archivo}</Text>
          )}
          
          <View style={styles.pdfButtonsContainer}>
            <TouchableOpacity 
              style={[styles.pdfButton, styles.viewButton]} 
              onPress={verArchivo}
            >
              <Text style={styles.pdfButtonText}>👁️ Ver Archivo</Text>
            </TouchableOpacity>
            <TouchableOpacity 
              style={[styles.pdfButton, styles.downloadButton]} 
              onPress={descargarArchivo}
            >
              <Text style={styles.pdfButtonText}>📥 Descargar</Text>
            </TouchableOpacity>
          </View>
        </View>
      ) : tieneContenido ? (
        // 🟢 LIBRO CON CONTENIDO DE TEXTO
        <ScrollView 
          style={styles.fullScreenScroll}
          contentContainerStyle={styles.scrollContent}
          showsVerticalScrollIndicator={true}
        >
          <Text style={styles.contentText}>
            {libro.contenido}
          </Text>
        </ScrollView>
      ) : (
        // LIBRO SIN CONTENIDO
        <View style={styles.noContent}>
          <Text style={styles.noContentText}>
            Este libro no tiene contenido disponible.
          </Text>
        </View>
      )}

      {/* 🟢 BOTÓN ELIMINAR */}
      {esBibliotecario && (
        <View style={styles.deleteButtonContainer}>
          <TouchableOpacity style={styles.deleteButton} onPress={handleEliminar}>
            <Text style={styles.deleteButtonText}>🗑 Eliminar libro</Text>
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}