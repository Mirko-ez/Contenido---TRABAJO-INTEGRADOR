import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  Image,
  ActivityIndicator,
} from "react-native";
import axios from "axios";
import { API_URL } from "../../config";
import { bibliotecarioStyles as styles } from "../styles/BibliotecarioStyles";

export default function BibliotecarioScreen({ navigation }: any) {
  const [libros, setLibros] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  const cargarLibros = async () => {
    try {
      const { data } = await axios.get(`${API_URL}/libros`);
      if (data.ok)
        setLibros(data.libros.filter((l: any) => l.estado === "pendiente"));
    } catch (e) {
      console.error("Error al cargar libros:", e);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    cargarLibros();
  }, []);

  const aprobarLibro = async (id: number) => {
    try {
      const { data } = await axios.put(`${API_URL}/libros/aprobar/${id}`);
      if (data.ok) {
        setLibros((prev) => prev.filter((l) => l.id !== id));
        Alert.alert("✅ Aprobado", "El libro fue aprobado correctamente.");
      }
    } catch {
      Alert.alert("Error", "No se pudo aprobar el libro.");
    }
  };

  const rechazarLibro = async (id: number) => {
    try {
      const { data } = await axios.put(`${API_URL}/libros/rechazar/${id}`);
      if (data.ok) {
        setLibros((prev) => prev.filter((l) => l.id !== id));
        Alert.alert("❌ Rechazado", "El libro fue rechazado.");
      }
    } catch {
      Alert.alert("Error", "No se pudo rechazar el libro.");
    }
  };

  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>← Volver</Text>
      </TouchableOpacity>

      <Text style={styles.title}>Solicitudes pendientes 📚</Text>

      {loading ? (
        <ActivityIndicator size="large" color="#007BFF" style={{ marginTop: 20 }} />
      ) : libros.length === 0 ? (
        <Text style={styles.noBooks}>No hay solicitudes pendientes.</Text>
      ) : (
        libros.map((libro) => (
          <View key={libro.id} style={styles.card}>
            {libro.imagen ? (
              <Image source={{ uri: libro.imagen }} style={styles.bookImage} />
            ) : (
              <View style={styles.imagePlaceholder}>
                <Text style={{ color: "#777" }}>Sin imagen</Text>
              </View>
            )}

            <View style={styles.textSection}>
              <Text style={styles.bookTitle}>{libro.titulo}</Text>
              <Text style={styles.bookAuthor}>Autor: {libro.autor}</Text>
              <Text style={styles.bookContent}>
                {libro.contenido?.length > 150
                  ? libro.contenido.substring(0, 150) + "..."
                  : libro.contenido}
              </Text>
            </View>

            <View style={styles.buttonsRow}>
              <TouchableOpacity
                style={[styles.button, styles.approveButton]}
                onPress={() => aprobarLibro(libro.id)}
              >
                <Text style={styles.buttonText}>Aprobar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={[styles.button, styles.rejectButton]}
                onPress={() => rechazarLibro(libro.id)}
              >
                <Text style={styles.buttonText}>Rechazar</Text>
              </TouchableOpacity>
            </View>
          </View>
        ))
      )}
    </ScrollView>
  );
}
