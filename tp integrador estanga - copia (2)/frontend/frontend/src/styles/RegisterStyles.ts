import { StyleSheet } from "react-native";

export const styles = StyleSheet.create({
  // 👇 NUEVOS ESTILOS PARA EL FONDO Y CONTENEDOR
  background: {
    flex: 1,
    width: '100%',
    height: '100%',
    justifyContent: 'center',
    alignItems: 'center',
  },
  container: {
    width: '90%',
    maxWidth: 400,
    backgroundColor: 'rgba(255, 255, 255, 0.85)', // 👈 MISMA TRANSPARENCIA QUE LOGIN
    borderRadius: 16,
    padding: 24,
    shadowColor: '#000',
    shadowOffset: {
      width: 0,
      height: 4,
    },
    shadowOpacity: 0.25,
    shadowRadius: 8,
    elevation: 8,
  },
  title: {
    color: "#111",
    fontSize: 24, // 👈 MISMOS TAMAÑOS QUE LOGIN
    fontWeight: "700",
    marginBottom: 24,
    textAlign: "center",
  },
  input: {
    width: "100%",
    height: 50, // 👈 MISMA ALTURA QUE LOGIN
    backgroundColor: "rgba(249, 250, 251, 0.9)", // 👈 TRANSPARENTE
    borderColor: "#d1d5db",
    borderWidth: 1,
    borderRadius: 10,
    paddingHorizontal: 16,
    marginTop: 16,
    fontSize: 16,
  },
  button: {
    width: "100%",
    backgroundColor: "#007AFF",
    paddingVertical: 14,
    borderRadius: 10,
    marginTop: 20,
    alignItems: "center",
    justifyContent: "center",
    height: 50, // 👈 MISMA ALTURA QUE LOGIN
  },
  buttonText: {
    color: "#fff",
    fontSize: 16,
    fontWeight: "600",
    textAlign: "center",
  },
  link: {
    color: "#007AFF",
    fontSize: 14,
    marginTop: 20, // 👈 MARGEN CONSISTENTE
    textAlign: "center",
    fontWeight: "500",
  },
  // 👇 ESTILOS MEJORADOS PARA LOS BOTONES DE ROL
  roleContainer: {
    flexDirection: "row",
    justifyContent: "center",
    marginVertical: 16,
    gap: 12,
  },
  roleButton: {
    paddingVertical: 10,
    paddingHorizontal: 24,
    borderWidth: 2,
    borderColor: "#007AFF",
    borderRadius: 25,
    backgroundColor: "rgba(255, 255, 255, 0.8)",
  },
  roleSelected: {
    backgroundColor: "#007AFF",
  },
  roleText: {
    color: "#007AFF",
    fontWeight: "600",
    fontSize: 14,
  },
  roleTextSelected: {
    color: "#fff",
  },
});