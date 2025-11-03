import React, { useState, useEffect, useContext } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  Image,
  Modal,
  useWindowDimensions,
  Alert,
} from "react-native";
import axios from "axios";
import { AuthContext } from "../context/AuthContext";
import { API_URL } from "../../config";
import { homeStyles as styles } from "../styles/HomeStyles";

export default function HomeScreen({ navigation, route }: any) {
  const { user, logout } = useContext(AuthContext);
  const [menuVisible, setMenuVisible] = useState(false);
  const [search, setSearch] = useState("");
  const [libros, setLibros] = useState<any[]>([]);
  const { width } = useWindowDimensions();

  const rol = user?.rol || "usuario";
  const numColumns = width < 700 ? 1 : 3;

  const cargarLibros = async () => {
    try {
      console.log("📚 CARGANDO LIBROS DESDE HOME...");
      const { data } = await axios.get(`${API_URL}/libros`);
      if (data.ok) {
        const librosAprobados = data.libros.filter((l: any) => l.estado === "aprobado");
        console.log("✅ LIBROS APROBADOS:", librosAprobados.length);
        setLibros(librosAprobados);
      }
    } catch (e) {
      console.error("❌ ERROR CARGANDO LIBROS:", e);
    }
  };

  useEffect(() => {
    cargarLibros();
  }, []);

  useEffect(() => {
    const unsubscribe = navigation.addListener('focus', () => {
      cargarLibros();
    });

    if (route.params?.refresh) {
      cargarLibros();
      navigation.setParams({ refresh: false });
    }

    return unsubscribe;
  }, [navigation, route.params]);

  // FUNCIÓN PARA OBTENER URL DE IMAGEN
  const getImagenUrl = (imagenUrl: string) => {
    if (!imagenUrl) return null;
    
    // Si es una URL permanente (empieza con /uploads/)
    if (imagenUrl.startsWith('/uploads/')) {
      return `${API_URL}${imagenUrl}`;
    }
    
    // Si ya es una URL completa y válida
    if (imagenUrl.startsWith('http')) {
      return imagenUrl;
    }
    
    return null;
  };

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
      {/* FONDO DE IMAGEN QUE OCUPA TODA LA PANTALLA */}
      <Image 
        source={require("../assets/fondomenu.jpg")}
        style={styles.backgroundImage}
        resizeMode="cover"
      />
      
      {/* CONTENIDO PRINCIPAL */}
      <View style={styles.content}>
        {/* HEADER */}
        <View style={styles.header}>
          {width >= 700 ? (
            // HEADER DE ESCRITORIO
            <View style={styles.desktopHeaderRow}>
              <View style={styles.leftHeaderGroup}>
                <TouchableOpacity onPress={() => setMenuVisible(true)}>
                  <Text style={styles.menuIcon}>☰</Text>
                </TouchableOpacity>

                <View style={styles.logoTitleContainer}>
                  <Image
                    source={require("../assets/logo.png")}
                    style={styles.logo}
                  />
                  <Text style={styles.headerTitle}>Biblioteca Virtual</Text>
                </View>
              </View>

              <View style={styles.desktopSearchContainer}>
                <TextInput
                  style={styles.inlineSearchInput}
                  placeholder="Buscar por título o autor"
                  value={search}
                  onChangeText={setSearch}
                  placeholderTextColor="#777"
                />
                <TouchableOpacity
                  style={styles.inlineSearchButton}
                  onPress={() => {}}
                >
                  <Text style={styles.searchIcon}>🔍</Text>
                </TouchableOpacity>
              </View>
            </View>
          ) : (
            // HEADER DE CELULAR
            <>
              <View style={styles.headerRow}>
                <TouchableOpacity onPress={() => setMenuVisible(true)}>
                  <Text style={styles.menuIcon}>☰</Text>
                </TouchableOpacity>

                <View style={styles.logoTitleContainer}>
                  <Image
                    source={require("../assets/logo.png")}
                    style={styles.logo}
                  />
                  <Text style={styles.headerTitle}>Biblioteca Virtual</Text>
                </View>
              </View>

              <View style={styles.centeredSearch}>
                <TextInput
                  style={styles.inlineSearchInput}
                  placeholder="Buscar por título o autor"
                  value={search}
                  onChangeText={setSearch}
                  placeholderTextColor="#777"
                />
                <TouchableOpacity
                  style={styles.inlineSearchButton}
                  onPress={() => {}}
                >
                  <Text style={styles.searchIcon}>🔍</Text>
                </TouchableOpacity>
              </View>
            </>
          )}
        </View>

        {/* LISTA DE LIBROS */}
        <View style={styles.bookSection}>
          <FlatList
            data={filtrados}
            keyExtractor={(item) => item.id.toString()}
            numColumns={numColumns}
            key={numColumns}
            columnWrapperStyle={numColumns > 1 ? styles.gridRow : undefined}
            contentContainerStyle={{
              alignItems: numColumns === 1 ? "center" : "stretch",
            }}
            renderItem={({ item }) => {
              const imagenUrl = getImagenUrl(item.imagen);
              const esImagenValida = !!imagenUrl;
              
              return (
                <TouchableOpacity
                  style={[
                    styles.card,
                    numColumns === 1 ? styles.cardMobile : styles.cardDesktop,
                  ]}
                  onPress={() => navigation.navigate("LibroDetalle", { libro: item })}
                >
                  {esImagenValida ? (
                    <Image 
                      source={{ uri: imagenUrl }} 
                      style={styles.bookImage}
                    />
                  ) : (
                    <View style={styles.imagePlaceholder}>
                      <Text style={styles.placeholderText}>📚 Sin imagen</Text>
                    </View>
                  )}
                  
                  <View style={styles.cardText}>
                    <Text style={styles.bookTitle} numberOfLines={2}>
                      {item.titulo}
                    </Text>
                    <Text style={styles.bookAuthor} numberOfLines={1}>
                      Por: {item.autor}
                    </Text>
                    
                    <View style={styles.bookStatus}>
                      <Text style={styles.bookStatusText}>
                        {item.tieneArchivo ? "📎 Con archivo" : "📖 Contenido completo"}
                      </Text>
                    </View>
                  </View>
                </TouchableOpacity>
              );
            }}
            
            ListEmptyComponent={
              <View style={styles.emptyContainer}>
                <Text style={styles.emptyText}>
                  {search ? "No se encontraron libros" : "No hay libros disponibles"}
                </Text>
              </View>
            }
          />
        </View>
      </View>

      {/* MENÚ LATERAL - SIN FONDO DE IMAGEN */}
      <Modal visible={menuVisible} transparent animationType="slide">
        <View style={styles.modalContainer}>
          {/* CONTENEDOR DEL MENÚ EN EL LADO IZQUIERDO */}
          <View style={[
            styles.menuBox,
            { 
              width: width < 700 ? '75%' : 300,
            }
          ]}>
            {/* CONTENIDO DEL MENÚ */}
            <View style={styles.menuContent}>
              {/* BOTÓN CERRAR ARRIBA A LA DERECHA */}
              <TouchableOpacity 
                style={styles.closeButtonTop}
                onPress={() => setMenuVisible(false)}
              >
                <Text style={styles.closeButtonText}>✕</Text>
              </TouchableOpacity>

              <Text style={styles.menuTitle}>
                Bienvenido, {user?.nombre || "Usuario"}
              </Text>
              <Text style={styles.menuSub}>Rol: {rol}</Text>

              <TouchableOpacity
                onPress={() => {
                  setMenuVisible(false);
                  navigation.navigate("Perfil");
                }}
                style={styles.menuItemButton}
              >
                <Text style={styles.menuItem}>👤 Perfil</Text>
              </TouchableOpacity>

              {(rol === "autor" || rol === "bibliotecario") && (
                <TouchableOpacity
                  onPress={() => {
                    setMenuVisible(false);
                    navigation.navigate("AgregarLibro");
                  }}
                  style={styles.menuItemButton}
                >
                  <Text style={styles.menuItem}>📖 Agregar libro</Text>
                </TouchableOpacity>
              )}

              {rol === "bibliotecario" && (
                <TouchableOpacity
                  onPress={() => {
                    setMenuVisible(false);
                    navigation.navigate("Solicitudes");
                  }}
                  style={styles.menuItemButton}
                >
                  <Text style={styles.menuItem}>📋 Solicitudes</Text>
                </TouchableOpacity>
              )}

              <TouchableOpacity 
                onPress={handleLogout}
                style={[styles.menuItemButton, { marginTop: 20 }]}
              >
                <Text style={[styles.menuItem, { color: "#ff4444" }]}>
                  🚪 Salir
                </Text>
              </TouchableOpacity>
            </View>
          </View>
          
          {/* FONDO SEMITRANSPARENTE - SE CIERRA AL TOCAR */}
          <TouchableOpacity 
            style={{ flex: 1 }}
            activeOpacity={1}
            onPress={() => setMenuVisible(false)}
          />
        </View>
      </Modal>
    </View>
  );
}