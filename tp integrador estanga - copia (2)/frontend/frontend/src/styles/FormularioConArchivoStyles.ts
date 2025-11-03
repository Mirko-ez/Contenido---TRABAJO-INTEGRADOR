// FormularioConArchivoStyles.ts - ESTILOS BÁSICOS
import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  input: {
    backgroundColor: "white",
    padding: 15,
    borderRadius: 8,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: "#ddd",
  },
  button: {
    backgroundColor: "#007bff",
    padding: 15,
    borderRadius: 8,
    alignItems: "center",
    marginVertical: 5,
  },
  buttonText: {
    color: "white",
    fontWeight: "bold",
  },
  error: {
    color: "red",
    textAlign: "center",
    marginTop: 10,
  },
  contenedorArchivo: {
    backgroundColor: "#f8f9fa",
    padding: 15,
    borderRadius: 8,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: "#dee2e6",
  },
  textoArchivo: {
    color: "green",
    fontWeight: "bold",
    marginBottom: 5,
  },
  infoArchivo: {
    color: "#333",
    marginBottom: 3,
  },
  detalleArchivo: {
    color: "#666",
    fontSize: 12,
  },
  imagePreview: {
    width: 200,
    height: 150,
    borderRadius: 8,
    marginBottom: 10,
  },
});