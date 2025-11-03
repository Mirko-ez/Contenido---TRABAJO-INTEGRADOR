import { StyleSheet, Dimensions } from "react-native";

const { width } = Dimensions.get("window");

export const homeStyles = StyleSheet.create({
  container: {
    flex: 1,
  },

  // FONDO QUE OCUPA TODA LA PANTALLA
  backgroundImage: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    width: '100%',
    height: '100%',
    opacity: 0.1,
  },

  // CONTENEDOR DEL CONTENIDO
  content: {
    flex: 1,
    backgroundColor: 'transparent',
  },

  // === HEADER ===
  header: {
    backgroundColor: "#007BFF",
    paddingHorizontal: 15,
    paddingVertical: 10,
  },

  // Header escritorio
  desktopHeaderRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
  },

  leftHeaderGroup: {
    flexDirection: "row",
    alignItems: "center",
    gap: 10,
  },

  desktopSearchContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  // Header móvil
  headerRow: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
  },

  menuIcon: {
    fontSize: 28,
    color: "#fff",
    marginRight: 12,
  },

  logoTitleContainer: {
    flexDirection: "row",
    alignItems: "center",
  },

  logo: {
    width: 42,
    height: 42,
    borderRadius: 21,
    marginRight: 8,
  },

  headerTitle: {
    color: "#fff",
    fontSize: 22,
    fontWeight: "bold",
  },

  // === BÚSQUEDA ===
  centeredSearch: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    marginTop: 10,
  },

  inlineSearchInput: {
    backgroundColor: "#fff",
    flex: 1,
    minWidth: 200,
    maxWidth: 350,
    height: 36,
    borderRadius: 10,
    paddingHorizontal: 12,
    fontSize: 14,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  inlineSearchButton: {
    marginLeft: 6,
  },

  searchIcon: {
    fontSize: 20,
    color: "#000",
  },

  // === GRID DE LIBROS ===
  bookSection: {
    marginTop: 18,
    flex: 1,
    paddingHorizontal: 8,
  },

  gridRow: {
    justifyContent: "space-around",
    flexWrap: "wrap",
  },

  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    overflow: "hidden",
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 4,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },

  cardDesktop: {
    width: "32%",
    height: 300,
    marginVertical: 8,
  },

  cardMobile: {
    width: "98%",
    height: 260,
    marginVertical: 10,
    marginHorizontal: "1%",
  },

  // IMAGEN
  bookImage: {
    width: "100%",
    height: 160,
    resizeMode: "cover",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
    backgroundColor: "#f0f0f0",
  },

  imagePlaceholder: {
    width: "100%",
    height: 160,
    backgroundColor: "#e9ecef",
    justifyContent: "center",
    alignItems: "center",
    borderTopLeftRadius: 12,
    borderTopRightRadius: 12,
  },

  placeholderText: {
    color: "#6c757d",
    fontSize: 14,
    fontWeight: "500",
  },

  cardText: {
    flex: 1,
    paddingHorizontal: 14,
    paddingVertical: 12,
    justifyContent: "space-between",
  },

  bookTitle: {
    fontWeight: "bold",
    fontSize: 16,
    color: "#222",
    marginBottom: 6,
    lineHeight: 20,
  },

  bookAuthor: {
    color: "#666",
    fontSize: 14,
    marginBottom: 8,
    fontWeight: "500",
  },

  bookStatus: {
    backgroundColor: "#f8f9fa",
    paddingHorizontal: 8,
    paddingVertical: 4,
    borderRadius: 6,
    alignSelf: "flex-start",
  },

  bookStatusText: {
    color: "#495057",
    fontSize: 12,
    fontWeight: "500",
  },

  emptyContainer: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    paddingVertical: 50,
  },

  emptyText: {
    fontSize: 16,
    color: "#6c757d",
    textAlign: "center",
  },

  // === MENÚ LATERAL ===
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    flexDirection: 'row',
  },

  menuBox: {
    backgroundColor: "#fff",
    width: "75%",
    height: "100%",
    paddingTop: 20,
    paddingHorizontal: 20,
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },

  menuContent: {
    flex: 1,
  },

  closeButtonTop: {
    alignSelf: 'flex-end',
    padding: 10,
    marginTop: -10,
    marginRight: -10,
  },

  closeButtonText: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#333',
  },

  menuTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#007BFF",
    marginBottom: 4,
  },

  menuSub: {
    fontSize: 14,
    color: "#666",
    marginBottom: 16,
  },

  menuItemButton: {
    paddingVertical: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#f0f0f0',
  },

  menuItem: {
    fontSize: 16,
    color: "#333",
  },
});