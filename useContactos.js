import { useCallback, useEffect, useState } from "react";
import { solicitarAPI } from "../services/api";
import { ordenarContactosPorFecha } from "../utils/formato";

// Pide la lista al servidor y la devuelve ordenada (lanza un error si algo falla).
async function pedirContactos() {
    const datos = await solicitarAPI("/api/contactos");
    if (!Array.isArray(datos)) {
        throw new Error("La respuesta del servidor no es válida.");
    }
    return ordenarContactosPorFecha(datos);
}

// Carga la lista de contactos (migración de cargarContactos de index.js).
//
// Devuelve:
//   contactos  -> arreglo ya ordenado por último mensaje
//   cargando   -> true mientras espera la primera respuesta
//   error      -> texto del error, o null
//   recargar   -> vuelve a pedir la lista mostrando "Cargando..."
//   actualizar -> vuelve a pedir la lista en silencio (para refrescar el último mensaje)
export function useContactos() {
    const [contactos, setContactos] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);

    const actualizar = useCallback(async () => {
        try {
            setContactos(await pedirContactos());
            setError(null);
        } catch (e) {
            setError(e.message);
        } finally {
            setCargando(false);
        }
    }, []);

    const recargar = useCallback(() => {
        setCargando(true);
        return actualizar();
    }, [actualizar]);

    // Se ejecuta una vez, cuando el componente aparece en pantalla.
    useEffect(() => {
        let cancelado = false;

        pedirContactos()
            .then((lista) => {
                if (cancelado) return;
                setContactos(lista);
                setError(null);
            })
            .catch((e) => {
                if (!cancelado) setError(e.message);
            })
            .finally(() => {
                if (!cancelado) setCargando(false);
            });

        // Si el componente desaparece antes de que llegue la respuesta, se ignora.
        return () => {
            cancelado = true;
        };
    }, []);

    return { contactos, cargando, error, recargar, actualizar };
}
