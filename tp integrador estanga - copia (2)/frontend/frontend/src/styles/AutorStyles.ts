import { StyleSheet } from "react-native";

export const autorStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },

  header: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: "#6C63FF",
    paddingHorizontal: 16,
    paddingVertical: 12,
  },

  title: {
    color: "#fff",
    fontSize: 18,
    fontWeight: "bold",
  },

  menuIcon: {
    fontSize: 24,
    color: "#fff",
  },

  searchInput: {
    backgroundColor: "#fff",
    margin: 12,
    padding: 10,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#ddd",
  },

  bookItem: {
    backgroundColor: "#fff",
    marginHorizontal: 12,
    marginVertical: 6,
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: "#e0e0e0",
  },

  bookTitle: {
    fontSize: 16,
    color: "#333",
  },

  // --- MENÚ LATERAL ---
  modalContainer: {
    flex: 1,
    backgroundColor: "rgba(0,0,0,0.3)",
    justifyContent: "flex-start",
  },

  menuBox: {
    backgroundColor: "#fff",
    width: "75%",
    height: "100%",
    paddingTop: 50,
    paddingHorizontal: 20,
    shadowColor: "#000",
    shadowOffset: { width: 2, height: 0 },
    shadowOpacity: 0.2,
    shadowRadius: 4,
    elevation: 5,
  },

  menuTitle: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#6C63FF",
    marginBottom: 4,
  },

  menuSub: {
    fontSize: 14,
    color: "#666",
    marginBottom: 16,
  },

  closeBtn: {
    color: "#6C63FF",
    fontWeight: "bold",
    marginBottom: 20,
  },

  menuItem: {
    fontSize: 16,
    marginBottom: 12,
    color: "#333",
  },
});
