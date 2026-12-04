// authContext.js
// Contexto de React para compartir el estado de la sesión con cualquier
// componente (reemplaza al objeto global window.Sesion del proyecto original).
import { createContext } from "react";

export const AuthContext = createContext(null);
