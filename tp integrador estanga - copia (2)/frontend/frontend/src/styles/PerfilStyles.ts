import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f6f7fb",
    alignItems: "center",
    padding: 16,
  },
  
  // 👇 NUEVO ESTILO PARA BOTÓN VOLVER (IGUAL AL AGREGAR LIBRO)
  backButton: {
    alignSelf: "flex-start",
    marginBottom: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
    backgroundColor: "#6c757d",
    borderRadius: 8,
    marginLeft: 16,
  },

  backButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14,
  },

  formContainer: {
    width: '90%',
    maxWidth: 500,
    backgroundColor: "#fff",
    borderRadius: 16,
    padding: 24,
    shadowColor: "#000",
    shadowOpacity: 0.1,
    shadowRadius: 8,
    shadowOffset: {
      width: 0,
      height: 2,
    },
    elevation: 4,
    marginTop: 10,
  },

  title: {
    fontSize: 22,
    fontWeight: "700",
    color: "#111",
    textAlign: "center",
    marginBottom: 20,
  },

  avatar: {
    width: 120,
    height: 120,
    borderRadius: 60,
    alignSelf: "center",
    marginBottom: 20,
    borderWidth: 3,
    borderColor: "#f0f0f0",
  },

  avatarPlaceholder: {
    width: 120,
    height: 120,
    borderRadius: 60,
    backgroundColor: "#eef2f7",
    alignSelf: "center",
    marginBottom: 20,
    alignItems: "center",
    justifyContent: "center",
    borderWidth: 3,
    borderColor: "#f0f0f0",
  },

  avatarEmoji: {
    fontSize: 40,
  },

  label: {
    fontWeight: "600",
    color: "#333",
    marginTop: 16,
    marginBottom: 6,
    fontSize: 15,
  },

  input: {
    backgroundColor: "#f9fafb",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    borderWidth: 1,
    borderColor: "#d1d5db",
    fontSize: 16,
  },

  readonly: {
    backgroundColor: "#f9fafb",
    borderRadius: 10,
    paddingHorizontal: 14,
    paddingVertical: 12,
    color: "#666",
    borderWidth: 1,
    borderColor: "#e5e7eb",
    fontSize: 16,
  },

  saveBtn: {
    marginTop: 24,
    backgroundColor: "#1a73e8",
    borderRadius: 10,
    paddingVertical: 14,
    alignItems: "center",
    justifyContent: "center",
    height: 50,
  },

  saveTxt: {
    color: "#fff",
    fontWeight: "700",
    fontSize: 16,
  },

 
});