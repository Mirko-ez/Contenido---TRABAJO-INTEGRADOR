import React from "react";
import RootNavigator from "./src/navigation/RootNavigator";
import { AuthProvider } from "./src/context/AuthContext";

// 👇 ESTO DEBE IR DENTRO DEL COMPONENTE App
export default function App() {
  // 👇 CONFIGURAR EL TÍTULO AQUÍ SÍ FUNCIONA
  React.useEffect(() => {
    if (typeof document !== 'undefined') {
      document.title = "BibliotecaVirtual";
    }
  }, []);

  return (
    <AuthProvider>
      <RootNavigator />
    </AuthProvider>
  );
}