// almacenamiento.js
// Pequeñas funciones para leer y escribir en localStorage sin que la app
// se rompa si el navegador lo bloquea (modo privado, almacenamiento lleno...).

export const CLAVE_TOKEN = "chatapp_token";
export const CLAVE_USUARIO = "chatapp_usuario";
export const CLAVE_PERFIL = "chatapp_perfil";

export function leerTexto(clave) {
    try {
        return localStorage.getItem(clave);
    } catch {
        return null;
    }
}

export function escribirTexto(clave, valor) {
    try {
        localStorage.setItem(clave, valor);
        return true;
    } catch {
        return false;
    }
}

export function leerJSON(clave) {
    try {
        return JSON.parse(localStorage.getItem(clave));
    } catch {
        return null;
    }
}

export function escribirJSON(clave, valor) {
    return escribirTexto(clave, JSON.stringify(valor));
}

export function borrar(clave) {
    try {
        localStorage.removeItem(clave);
    } catch {
        // si el navegador no deja borrar, no hay nada más que hacer
    }
}
