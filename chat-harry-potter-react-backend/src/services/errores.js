// errores.js
// Errores con código HTTP, compartidos por api.js y mockServer.js.

// Crea un Error y le agrega el código HTTP (0 = no hubo conexión).
export function crearError(mensaje, status) {
    const error = new Error(mensaje);
    error.status = status;
    return error;
}

// Mensaje comprensible según el código HTTP, por si el backend no manda uno.
export function mensajePorDefecto(status) {
    switch (status) {
        case 400:
            return "La solicitud no es válida.";
        case 401:
            return "Credenciales o sesión inválidas.";
        case 404:
            return "No se encontró lo solicitado.";
        case 500:
            return "Error interno del servidor.";
        default:
            return "Ocurrió un error al realizar la solicitud.";
    }
}
