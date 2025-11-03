import { StyleSheet } from "react-native";

export const formContainer = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: "#f5f8fc",
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 16,
  },
  box: {
    backgroundColor: "#fff",
    width: "90%",
    maxWidth: 400,
    borderRadius: 16,
    padding: 20,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.15,
    shadowRadius: 6,
    elevation: 5,
  },
});
