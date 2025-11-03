import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f8f9fa",
    alignItems: "center",
    padding: 16,
  },

  contentContainer: {
    width: '90%',
    maxWidth: 500,
    alignItems: "center",
    flex: 1,
    justifyContent: "center", // 👈 CENTRAR VERTICALMENTE CUANDO HAY LOADING
  },

  backButton: {
    alignSelf: "flex-start",
    marginBottom: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "#6c757d",
    borderRadius: 8,
  },

  backButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
    color: "#333",
  },

  card: {
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    marginBottom: 16,
    width: "100%",
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 4,
    borderLeftWidth: 4,
    borderLeftColor: "#007bff",
  },

  bookTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 8,
    color: "#333",
  },

  bookAuthor: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
    fontWeight: "500",
  },

  bookContent: {
    fontSize: 14,
    color: "#555",
    marginBottom: 16,
    lineHeight: 20,
    backgroundColor: "#f9fafb",
    padding: 12,
    borderRadius: 8,
  },

  actions: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },

  btn: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    height: 44,
  },

  btnText: {
    color: "white",
    textAlign: "center",
    fontWeight: "bold",
    fontSize: 14,
  },

  noBooks: {
    textAlign: "center",
    fontSize: 16,
    color: "#666",
    marginTop: 40,
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    width: "100%",
  },

  loadingText: {
    fontSize: 16,
    textAlign: "center",
    marginTop: 16,
    color: "#666",
  },

  errorContainer: {
    alignItems: "center",
    justifyContent: "center",
    flex: 1,
  },

  errorText: {
    textAlign: "center",
    fontSize: 16,
    color: "#dc3545",
    marginBottom: 20,
    backgroundColor: "white",
    padding: 20,
    borderRadius: 12,
    width: "100%",
  },

  retryButton: {
    backgroundColor: "#007bff",
    paddingVertical: 12,
    paddingHorizontal: 24,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
    height: 44,
  },

  retryButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },
});