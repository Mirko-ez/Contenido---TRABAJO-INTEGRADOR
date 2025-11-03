import { StyleSheet } from "react-native";

export const bibliotecarioStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f4f6f8",
    padding: 16,
  },

  backButton: {
    marginBottom: 10,
    backgroundColor: "#333",
    padding: 8,
    borderRadius: 6,
    alignSelf: "flex-start",
  },

  backText: {
    color: "#fff",
    fontWeight: "bold",
  },

  title: {
    textAlign: "center",
    fontSize: 20,
    fontWeight: "bold",
    marginVertical: 10,
    color: "#222",
  },

  // 📚 Tarjeta de solicitud
  card: {
    backgroundColor: "#fff",
    borderRadius: 12,
    padding: 14,
    marginBottom: 14,
    shadowColor: "#000",
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 3,
  },

  bookImage: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    marginBottom: 10,
  },

  imagePlaceholder: {
    width: "100%",
    height: 180,
    borderRadius: 10,
    backgroundColor: "#ddd",
    justifyContent: "center",
    alignItems: "center",
    marginBottom: 10,
  },

  textSection: {
    marginBottom: 12,
  },

  bookTitle: {
    fontSize: 16,
    fontWeight: "bold",
    color: "#222",
    marginBottom: 4,
  },

  bookAuthor: {
    fontSize: 14,
    color: "#555",
    marginBottom: 6,
  },

  bookContent: {
    fontSize: 13,
    color: "#444",
  },

  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 10,
  },

  button: {
    flex: 1,
    padding: 10,
    borderRadius: 6,
    alignItems: "center",
    marginHorizontal: 5,
  },

  approveButton: {
    backgroundColor: "#28a745",
  },

  rejectButton: {
    backgroundColor: "#dc3545",
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  noBooks: {
    textAlign: "center",
    marginTop: 25,
    color: "#666",
    fontSize: 15,
  },
});
