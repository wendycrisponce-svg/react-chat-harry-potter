import { useCallback, useEffect, useMemo, useState } from "react";
import { registrarAlNoAutorizado, solicitarAPI } from "../services/api";
import { guardarSesion, haySesion, limpiarSesion } from "../services/sesion";
import { AuthContext } from "./authContext";

// Interpreta la respuesta del login: acepta "token" o "accessToken" y, si el
// servidor no devuelve datos del usuario, usa el nombre escrito en el formulario.
function leerRespuesta(resp, usuario) {
    return {
        token: (resp && (resp.token || resp.accessToken)) || null,
        usuario: (resp && (resp.usuario || resp.user)) || { nombre: usuario },
    };
}

export default function AuthProvider({ children }) {
    // "autenticado" es un ESTADO: cuando cambia, React vuelve a dibujar la app
    // y muestra el login o el chat según corresponda.
    const [autenticado, setAutenticado] = useState(haySesion);

    // Si el servidor responde 401 en cualquier momento, se cierra la sesión.
    useEffect(() => {
        registrarAlNoAutorizado(() => {
            limpiarSesion();
            setAutenticado(false);
        });
        return () => registrarAlNoAutorizado(null);
    }, []);

    const iniciarSesion = useCallback(async (usuario, clave) => {
        const resp = await solicitarAPI("/api/auth/login", {
            method: "POST",
            body: { usuario, clave },
        });

        const datosSesion = leerRespuesta(resp, usuario);

        if (!datosSesion.token) {
            throw new Error("El servidor no devolvió un token de sesión.");
        }

        guardarSesion(datosSesion);
        setAutenticado(true);
    }, []);

    const cerrarSesion = useCallback(() => {
        limpiarSesion();
        setAutenticado(false);
    }, []);

    const valor = useMemo(
        () => ({ autenticado, iniciarSesion, cerrarSesion }),
        [autenticado, iniciarSesion, cerrarSesion],
    );

    return <AuthContext.Provider value={valor}>{children}</AuthContext.Provider>;
}
