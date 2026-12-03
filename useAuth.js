import { useContext } from "react";
import { AuthContext } from "../context/authContext";

// Atajo para leer la sesión desde cualquier componente:
//   const { autenticado, iniciarSesion, cerrarSesion } = useAuth();
export function useAuth() {
    const contexto = useContext(AuthContext);
    if (!contexto) {
        throw new Error("useAuth tiene que usarse dentro de <AuthProvider>.");
    }
    return contexto;
}
