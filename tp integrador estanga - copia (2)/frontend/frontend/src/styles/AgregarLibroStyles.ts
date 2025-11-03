import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
    alignItems: "center", // 👈 CENTRAR CONTENIDO
    padding: 16,
  },

  // 👇 NUEVO CONTENEDOR MÁS ANGOSTO
  formContainer: {
    width: '90%',
    maxWidth: 500, // 👈 MÁXIMO ANCHO
    backgroundColor: "white",
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 2,
    },
    shadowOpacity: 0.1,
    shadowRadius: 8,
    elevation: 4,
    marginTop: 10,
  },

  title: {
    fontSize: 24, // 👈 TAMAÑO CONSISTENTE
    fontWeight: "bold",
    color: "#333",
    marginBottom: 20,
    textAlign: "center",
  },

  input: {
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10, // 👈 BORDES MÁS REDONDEADOS
    padding: 14,
    fontSize: 16,
    marginBottom: 16,
    width: "100%",
  },

  textArea: {
    backgroundColor: "#f9fafb",
    borderWidth: 1,
    borderColor: "#d1d5db",
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 8,
    width: "100%",
    textAlignVertical: "top",
    minHeight: 150, // 👈 ALTURA MÍNIMA
  },

  button: {
    backgroundColor: "#007bff",
    paddingVertical: 14,
    paddingHorizontal: 20,
    borderRadius: 10, // 👈 BORDES CONSISTENTES
    alignItems: "center",
    justifyContent: "center",
    width: "100%",
    marginVertical: 8,
  },

  buttonText: {
    color: "white",
    fontSize: 16,
    fontWeight: "bold",
  },

  buttonsRow: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 10,
    width: "100%",
  },

  imagePreview: {
    width: 180, // 👈 TAMAÑO REDUCIDO
    height: 135,
    borderRadius: 10,
    marginVertical: 10,
    alignSelf: "center", // 👈 CENTRAR IMAGEN
  },

  fileInfo: {
    backgroundColor: "#e3f2fd",
    padding: 12,
    borderRadius: 10,
    marginVertical: 10,
    fontSize: 14,
    color: "#1565c0",
  },

  error: {
    color: "red",
    fontSize: 14,
    textAlign: "center",
    marginVertical: 10,
    backgroundColor: "#ffebee",
    padding: 12,
    borderRadius: 10,
  },

  selectorModo: {
    flexDirection: "row",
    marginBottom: 20,
    width: "100%",
  },

  botonModo: {
    flex: 1,
    padding: 12,
    alignItems: "center",
    borderRadius: 10,
    marginHorizontal: 5,
  },

  botonModoActivo: {
    backgroundColor: "#007bff",
  },

  botonModoInactivo: {
    backgroundColor: "#f8f9fa",
  },

  textoModoActivo: {
    color: "white",
    fontWeight: "bold",
  },

  textoModoInactivo: {
    color: "#333",
  },

  contenedorArchivo: {
    backgroundColor: "#e8f5e8",
    padding: 16,
    borderRadius: 10,
    borderWidth: 2,
    borderColor: "#4caf50",
    marginVertical: 10,
    minHeight: 100,
    justifyContent: "center",
    alignItems: "center",
  },

  textoArchivo: {
    color: "#2e7d32",
    fontWeight: "bold",
    fontSize: 16,
    textAlign: "center",
  },

  infoArchivo: {
    color: "#333",
    textAlign: "center",
    marginTop: 5,
    fontSize: 14,
  },

  detalleArchivo: {
    color: "#666",
    fontSize: 12,
    textAlign: "center",
    marginTop: 8,
  },

  // 👇 NUEVO ESTILO PARA EL BOTÓN VOLVER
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

  // 👇 ESTILOS PARA CONTADOR DE CARACTERES
  characterCounter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 8,
    paddingHorizontal: 4,
  },

  characterText: {
    fontSize: 12,
  },
});