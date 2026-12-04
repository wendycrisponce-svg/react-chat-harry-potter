// api.js
// Punto único de comunicación con el backend (migración de api.js original).
//
// El resto de la app solo llama a solicitarAPI("/api/...", opciones) y no sabe
// si del otro lado hay un servidor real o el servidor simulado. Esa separación
// permite cambiar el origen de los datos sin tocar ningún componente.

import { API_URL, USAR_MOCK } from "../config";
import { CLAVE_TOKEN, borrar, leerTexto } from "./almacenamiento";
import { crearError, mensajePorDefecto } from "./errores";
import { responderMock } from "./mockServer";

// En el original, un 401 hacía window.location.href = "login.html".
// En React no recargamos la página: quien maneja la sesión (AuthProvider)
// registra acá una función y api.js la llama cuando el servidor responde 401.
let alNoAutorizado = null;

export function registrarAlNoAutorizado(funcion) {
    alNoAutorizado = funcion;
}

function manejarNoAutorizado(ruta, status) {
    // No se redirige si el 401 ocurre en el propio login: el usuario todavía
    // está intentando autenticarse.
    if (status === 401 && ruta !== "/api/auth/login") {
        borrar(CLAVE_TOKEN);
        if (alNoAutorizado) alNoAutorizado();
    }
}

export async function solicitarAPI(ruta, opciones = {}) {
    // Modo demo (sin backend): responde el servidor simulado.
    if (USAR_MOCK) {
        try {
            return await responderMock(ruta, opciones);
        } catch (error) {
            manejarNoAutorizado(ruta, error.status);
            throw error;
        }
    }

    // Modo backend real: fetch como en el proyecto original.
    const { headers: headersExtra, body, ...resto } = opciones;

    const configuracion = {
        method: "GET",
        ...resto,
        headers: {
            Accept: "application/json",
            ...headersExtra,
        },
    };

    const token = leerTexto(CLAVE_TOKEN);
    if (token) {
        configuracion.headers["Authorization"] = `Bearer ${token}`;
    }

    if (body !== undefined && body !== null) {
        configuracion.headers["Content-Type"] = "application/json";
        configuracion.body = JSON.stringify(body);
    }

    let respuesta;
    try {
        respuesta = await fetch(`${API_URL}${ruta}`, configuracion);
    } catch {
        throw crearError(
            "No se pudo conectar con el servidor. Verificá que el backend esté encendido y que VITE_API_URL sea correcta.",
            0,
        );
    }

    const tipoContenido = respuesta.headers.get("content-type") || "";
    let datos = null;
    if (tipoContenido.includes("application/json")) {
        try {
            datos = await respuesta.json();
        } catch {
            datos = null;
        }
    }

    if (!respuesta.ok) {
        manejarNoAutorizado(ruta, respuesta.status);

        const mensajeError =
            datos?.mensaje ||
            datos?.message ||
            (typeof datos?.error === "string" ? datos.error : null) ||
            mensajePorDefecto(respuesta.status);

        throw crearError(mensajeError, respuesta.status);
    }

    return datos;
}
