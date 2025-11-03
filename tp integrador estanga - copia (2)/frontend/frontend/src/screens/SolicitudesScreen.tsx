import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  Alert,
  ActivityIndicator,
} from "react-native";
import axios from "axios";
import { API_URL } from "../../config";
import { styles } from "../styles/SolicitudesStyles";

export default function SolicitudesScreen({ navigation }: any) {
  const [libros, setLibros] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const cargarLibros = async () => {
    try {
      setError(null);
      setLoading(true);
      console.log("🚀 Solicitando libros desde:", `${API_URL}/libros`);
      const { data } = await axios.get(`${API_URL}/libros`);
      console.log("📚 Datos recibidos del backend:", data);

      const lista = Array.isArray(data)
        ? data
        : Array.isArray(data.libros)
        ? data.libros
        : [];

      console.log("📘 Lista procesada:", lista);

      const pendientes = lista.filter(
        (libro: any) =>
          (libro.estado || "").toLowerCase() === "pendiente" ||
          libro.estado === null ||
          libro.estado === undefined
      );

      console.log("📕 Pendientes filtrados:", pendientes);
      setLibros(pendientes);
    } catch (e) {
      console.error("❌ Error al cargar libros:", e);
      setError("No se pudieron cargar las solicitudes.");
    } finally {
      setLoading(false);
    }
  };

  const manejarAprobacion = async (id: number, accion: "aprobar" | "rechazar") => {
    try {
      await axios.put(`${API_URL}/libros/${accion}/${id}`);
      Alert.alert("✅ Éxito", `Libro ${accion === "aprobar" ? "aprobado" : "rechazado"} correctamente.`);
      cargarLibros();
    } catch (e) {
      console.error(e);
      Alert.alert("❌ Error", "No se pudo actualizar el libro.");
    }
  };

  useEffect(() => {
    cargarLibros();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', cargarLibros);
    return unsubscribe;
  }, [navigation]);

  if (loading) {
    return (
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate("Home", { refresh: true })}
        >
          <Text style={styles.backButtonText}>⬅ Volver</Text>
        </TouchableOpacity>
        <View style={styles.contentContainer}>
          <ActivityIndicator size="large" color="#007bff" />
          <Text style={styles.loadingText}>Cargando solicitudes...</Text>
        </View>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.container}>
        <TouchableOpacity
          style={styles.backButton}
          onPress={() => navigation.navigate("Home", { refresh: true })}
        >
          <Text style={styles.backButtonText}>⬅ Volver</Text>
        </TouchableOpacity>
        <View style={styles.contentContainer}>
          <Text style={styles.errorText}>❌ {error}</Text>
          <TouchableOpacity
            style={styles.retryButton}
            onPress={cargarLibros}
          >
            <Text style={styles.retryButtonText}>🔄 Reintentar</Text>
          </TouchableOpacity>
        </View>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate("Home", { refresh: true })}
      >
        <Text style={styles.backButtonText}>⬅ Volver</Text>
      </TouchableOpacity>

      <View style={[styles.contentContainer, { justifyContent: 'flex-start' }]}>
        <Text style={styles.title}>Solicitudes Pendientes 📚</Text>

        {libros.length === 0 ? (
          <Text style={styles.noBooks}>✅ No hay solicitudes pendientes</Text>
        ) : (
          <FlatList
            data={libros}
            keyExtractor={(item) => item.id.toString()}
            showsVerticalScrollIndicator={false}
            style={{ width: "100%" }}
            renderItem={({ item }) => (
              <View style={styles.card}>
                <Text style={styles.bookTitle}>{item.titulo}</Text>
                <Text style={styles.bookAuthor}>
                  ✍️ Autor: {item.autor || "Desconocido"}
                </Text>
                
                {item.contenido && item.contenido !== "Contenido en archivo adjunto" && (
                  <Text style={styles.bookContent}>
                    {item.contenido.length > 150
                      ? item.contenido.substring(0, 150) + "..."
                      : item.contenido}
                  </Text>
                )}

                {item.contenido === "Contenido en archivo adjunto" && (
                  <Text style={[styles.bookContent, { color: "#17a2b8" }]}>
                    📎 Contenido en archivo adjunto
                  </Text>
                )}

                <View style={styles.actions}>
                  <TouchableOpacity
                    style={[styles.btn, { backgroundColor: "#28a745" }]}
                    onPress={() => manejarAprobacion(item.id, "aprobar")}
                  >
                    <Text style={styles.btnText}>✅ Aprobar</Text>
                  </TouchableOpacity>
                  <TouchableOpacity
                    style={[styles.btn, { backgroundColor: "#dc3545" }]}
                    onPress={() => manejarAprobacion(item.id, "rechazar")}
                  >
                    <Text style={styles.btnText}>❌ Rechazar</Text>
                  </TouchableOpacity>
                </View>
              </View>
            )}
          />
        )}
      </View>
    </View>
  );
}