import React, { useState, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Modal,
} from "react-native";
import { AuthContext } from "../context/AuthContext";
import { autorStyles as styles } from "../styles/AutorStyles";


export default function AutorScreen({ navigation }: any) {
  const { user, logout } = useContext(AuthContext);
  const [menuVisible, setMenuVisible] = useState(false);
  const [search, setSearch] = useState("");
  const [libros, setLibros] = useState([
    { id: "1", titulo: "Mi libro nuevo" },
    { id: "2", titulo: "Historias del autor" },
  ]);

  const filtrados = libros.filter((libro) =>
    libro.titulo.toLowerCase().includes(search.toLowerCase())
  );

  const handleLogout = async () => {
    await logout();
    navigation.reset({
      index: 0,
      routes: [{ name: "Login" }],
    });
  };

  return (
    <View style={styles.container}>
      {/* Barra superior */}
      <View style={styles.header}>
        <TouchableOpacity onPress={() => setMenuVisible(true)}>
          <Text style={styles.menuIcon}>☰</Text>
        </TouchableOpacity>
        <Text style={styles.title}>Panel del Autor ✍️</Text>
      </View>

      {/* Buscador */}
      <TextInput
        style={styles.searchInput}
        placeholder="Buscar libro..."
        value={search}
        onChangeText={setSearch}
      />

      {/* Lista de libros */}
      <FlatList
        data={filtrados}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.bookItem}>
            <Text style={styles.bookTitle}>{item.titulo}</Text>
          </View>
        )}
      />

      {/* Menú lateral */}
      <Modal visible={menuVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          <View style={styles.menuBox}>
            <Text style={styles.menuTitle}>
              Hola, {user?.nombre || "Autor"}
            </Text>
            <Text style={styles.menuSub}>Rol: autor</Text>

            <TouchableOpacity onPress={() => setMenuVisible(false)}>
              <Text style={styles.closeBtn}>✖ Cerrar menú</Text>
            </TouchableOpacity>

            <TouchableOpacity>
              <Text style={styles.menuItem}>Perfil</Text>
            </TouchableOpacity>

            <TouchableOpacity>
              <Text style={styles.menuItem}>Agregar libro</Text>
            </TouchableOpacity>

            <TouchableOpacity onPress={handleLogout}>
              <Text style={[styles.menuItem, { color: "red", marginTop: 10 }]}>
                Cerrar sesión
              </Text>
            </TouchableOpacity>
          </View>
        </View>
      </Modal>
    </View>
  );
}
