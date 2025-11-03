import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f5f5",
  },
  
  // 🟢 SCROLLVIEW QUE OCUPA TODA LA PANTALLA
  fullScreenScroll: {
    flex: 1,
    backgroundColor: "white",
  },
  
  scrollContent: {
    padding: 20,
    paddingBottom: 40, // Espacio para el botón eliminar
  },

  backButton: {
    padding: 16,
    paddingTop: 10,
  },

  backText: {
    color: "#007BFF",
    fontWeight: "bold",
    fontSize: 16,
  },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
    textAlign: "center",
    paddingHorizontal: 16,
  },

  author: {
    fontSize: 16,
    color: "#666",
    marginBottom: 20,
    textAlign: "center",
    paddingHorizontal: 16,
  },

  contentText: {
    fontSize: 16,
    lineHeight: 24,
    color: "#333",
    textAlign: "justify",
  },

  // 🟢 CONTENEDOR PARA BOTÓN ELIMINAR CENTRADO
  deleteButtonContainer: {
    padding: 16,
    backgroundColor: "#f5f5f5",
    borderTopWidth: 1,
    borderTopColor: "#e0e0e0",
    alignItems: "center", // 🟢 CENTRADO
  },

  // 🟢 BOTÓN ELIMINAR MÁS CHICO
  deleteButton: {
    backgroundColor: "#DC3545",
    paddingVertical: 10, // 🟢 MÁS CHICO
    paddingHorizontal: 20, // 🟢 MÁS CHICO
    borderRadius: 8,
    minWidth: 150, // 🟢 ANCHO CONTROLADO
  },

  deleteButtonText: {
    color: "white",
    fontWeight: "bold",
    fontSize: 14, // 🟢 TEXTO MÁS CHICO
    textAlign: "center",
  },

  // 🟢 SECCIÓN ARCHIVO MEJORADA
  pdfSection: {
    flex: 1,
    backgroundColor: "white",
    padding: 20,
    justifyContent: "center",
  },

  pdfLabel: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#333",
    marginBottom: 8,
    textAlign: "center",
  },

  pdfType: {
    fontSize: 14,
    color: "#666",
    marginBottom: 8,
    textAlign: "center",
    fontStyle: "italic",
  },

  // 🟢 AGREGAR ESTE ESTILO FALTANTE
  pdfName: {
    fontSize: 14,
    color: "#333",
    marginBottom: 20,
    textAlign: "center",
    fontWeight: "500",
  },

  pdfButtonsContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },

  pdfButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: "center",
    justifyContent: "center",
  },

  // 🟢 NUEVO ESTILO PARA BOTÓN VER
  viewButton: {
    backgroundColor: "#007BFF",
  },

  downloadButton: {
    backgroundColor: "#28A745",
  },

  pdfButtonText: {
    color: "white",
    fontSize: 14,
    fontWeight: "bold",
    textAlign: "center",
  },

  // SIN CONTENIDO
  noContent: {
    flex: 1,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  noContentText: {
    fontSize: 16,
    color: "#666",
    textAlign: "center",
  },

  // MODAL
  modalOverlay: {
    flex: 1,
    backgroundColor: "rgba(0, 0, 0, 0.5)",
    justifyContent: "center",
    alignItems: "center",
    padding: 20,
  },

  modalContainer: {
    backgroundColor: "white",
    borderRadius: 12,
    padding: 20,
    width: "80%",
  },

  modalTitle: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 12,
    textAlign: "center",
  },

  modalMessage: {
    fontSize: 16,
    marginBottom: 8,
    textAlign: "center",
  },

  modalWarning: {
    fontSize: 14,
    color: "#DC3545",
    marginBottom: 20,
    textAlign: "center",
  },

  modalButtons: {
    flexDirection: "row",
    justifyContent: "space-between",
    gap: 12,
  },

  modalButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 6,
  },

  cancelButton: {
    backgroundColor: "#6C757D",
  },

  confirmButton: {
    backgroundColor: "#DC3545",
  },

  cancelButtonText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },

  confirmButtonText: {
    color: "white",
    fontWeight: "bold",
    textAlign: "center",
  },
});