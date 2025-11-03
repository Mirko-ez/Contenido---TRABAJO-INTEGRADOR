import { StyleSheet } from "react-native";

export const formStyles = StyleSheet.create({
  errorBox: {
    backgroundColor: "#ffe6e6", // rojo claro
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginTop: 10,
    alignSelf: "stretch",
    alignItems: "center",
  },
  successBox: {
    backgroundColor: "#e6ffe6", // verde claro
    borderRadius: 8,
    paddingVertical: 8,
    paddingHorizontal: 12,
    marginTop: 10,
    alignSelf: "stretch",
    alignItems: "center",
  },
  errorText: {
    color: "#b30000",
    fontSize: 14,
    textAlign: "center",
    fontWeight: "500",
  },
  successText: {
    color: "#006600",
    fontSize: 14,
    textAlign: "center",
    fontWeight: "500",
  },
});
