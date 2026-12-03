// sesion.js
// Migración de Sesion.js: guarda el token y el perfil del usuario, y los
// valida antes de usarlos. Ya NO toca el DOM ni redirige páginas: de eso se
// encarga React (ver context/AuthProvider.jsx).

import { solicitarAPI } from "./api";
import {
    CLAVE_PERFIL,
    CLAVE_TOKEN,
    CLAVE_USUARIO,
    borrar,
    escribirJSON,
    escribirTexto,
    leerJSON,
    leerTexto,
} from "./almacenamiento";

export const MAX_NOMBRE = 30;
export const MAX_DESCRIPCION = 100;
export const ESTADOS = ["disponible", "ocupado", "no molestar"];

const MAX_LARGO_FOTO = 500000;
const CAMPOS_PERFIL = ["_id", "nombre", "descripcion", "estado", "fotoUrl"];
const CAMPOS_EDITABLES = ["nombre", "descripcion", "estado", "fotoUrl"];

// Cada vez que se guarda el perfil sube este número. Si una carga del servidor
// termina DESPUÉS de un guardado, se descarta para no pisar lo que se acaba de guardar.
let revisionPerfil = 0;

// ---------------------------------------------------------------------------
// Validación y limpieza de datos
// ---------------------------------------------------------------------------

function esObjeto(valor) {
    return !!valor && typeof valor === "object" && !Array.isArray(valor);
}

function limpiarTexto(valor, max) {
    if (typeof valor !== "string" && typeof valor !== "number") return "";
    return String(valor)
        .trim()
        .slice(0, max)
        .replace(/[\uD800-\uDBFF]$/, ""); // no deja cortado un emoji a la mitad
}

function limpiarFoto(valor) {
    if (typeof valor !== "string") return "";
    const foto = valor.trim();
    if (!foto || foto.length > MAX_LARGO_FOTO) return "";
    if (/^data:image\/(png|jpe?g|gif|webp);base64,/i.test(foto)) return foto;
    if (/^[a-z][a-z0-9+.-]*:/i.test(foto) && !/^https?:/i.test(foto)) return "";
    return foto;
}

function mezclar(base, extra, campos) {
    const resultado = { ...base };
    if (esObjeto(extra)) {
        campos.forEach((campo) => {
            if (extra[campo] !== undefined && extra[campo] !== null) {
                resultado[campo] = extra[campo];
            }
        });
    }
    return resultado;
}

// Descarta del usuario cualquier dato sensible (contraseñas, tokens...).
function sanitizarUsuario(usuario) {
    if (!esObjeto(usuario)) return null;
    const limpio = {};
    Object.keys(usuario).forEach((clave) => {
        const esPeligrosa =
            clave === "__proto__" || clave === "constructor" || clave === "prototype";
        const esSensible = /pass|clave|contrase|hash|token|secret/i.test(clave);
        if (!esPeligrosa && !esSensible) limpio[clave] = usuario[clave];
    });
    return limpio;
}

export function crearPerfil(datos) {
    datos = esObjeto(datos) ? datos : {};
    return {
        _id: datos._id || null,
        nombre: limpiarTexto(datos.nombre, MAX_NOMBRE),
        descripcion: limpiarTexto(datos.descripcion, MAX_DESCRIPCION),
        estado: ESTADOS.includes(datos.estado) ? datos.estado : "disponible",
        fotoUrl: limpiarFoto(datos.fotoUrl),
    };
}

// Los radios del formulario usan "no-molestar"; el perfil guarda "no molestar".
export function estadoARadio(estado) {
    return String(estado || "").replace(/ /g, "-");
}

export function radioAEstado(valor) {
    return String(valor || "").replace(/-/g, " ");
}

// ---------------------------------------------------------------------------
// Sesión
// ---------------------------------------------------------------------------

export function haySesion() {
    const token = leerTexto(CLAVE_TOKEN);
    return typeof token === "string" && token.trim() !== "";
}

function obtenerUsuario() {
    const usuario = leerJSON(CLAVE_USUARIO);
    return esObjeto(usuario) ? usuario : null;
}

// Guarda el token y los datos del usuario que devolvió el login.
export function guardarSesion(datos) {
    if (!esObjeto(datos) || typeof datos.token !== "string" || datos.token.trim() === "") {
        throw new Error("No se pudo iniciar sesión: falta el token.");
    }

    if (!escribirTexto(CLAVE_TOKEN, datos.token.trim())) {
        throw new Error(
            "No se pudo guardar la sesión en este navegador (¿almacenamiento bloqueado o lleno?).",
        );
    }

    const usuario = sanitizarUsuario(datos.usuario);
    if (!usuario) {
        borrar(CLAVE_USUARIO);
        return;
    }
    escribirJSON(CLAVE_USUARIO, usuario);

    // Si entra otra persona, el perfil guardado de la anterior no se reutiliza.
    const perfilGuardado = leerJSON(CLAVE_PERFIL);
    const hayPerfil = esObjeto(perfilGuardado);
    const idNuevo = usuario._id ? String(usuario._id) : null;
    const idGuardado = hayPerfil && perfilGuardado._id ? String(perfilGuardado._id) : null;
    const esOtroUsuario = idNuevo !== null && idGuardado !== null && idNuevo !== idGuardado;

    if (!hayPerfil || esOtroUsuario) {
        escribirJSON(CLAVE_PERFIL, crearPerfil(usuario));
    } else if (idGuardado === null && idNuevo !== null) {
        escribirJSON(CLAVE_PERFIL, crearPerfil({ ...perfilGuardado, _id: usuario._id }));
    }
}

export function limpiarSesion() {
    borrar(CLAVE_TOKEN);
    borrar(CLAVE_USUARIO);
}

// ---------------------------------------------------------------------------
// Perfil
// ---------------------------------------------------------------------------

function obtenerPerfilLocal() {
    const perfil = leerJSON(CLAVE_PERFIL);
    return esObjeto(perfil) ? crearPerfil(perfil) : null;
}

function perfilBase() {
    return obtenerPerfilLocal() || crearPerfil(obtenerUsuario());
}

// Devuelve el perfil: primero intenta traerlo del servidor y, si falla, usa el guardado.
export async function cargarPerfil() {
    const revisionAlEmpezar = revisionPerfil;

    try {
        const remoto = await solicitarAPI("/api/perfil");

        if (revisionPerfil !== revisionAlEmpezar) return perfilBase();

        if (esObjeto(remoto)) {
            const perfil = crearPerfil(mezclar(perfilBase(), remoto, CAMPOS_PERFIL));
            escribirJSON(CLAVE_PERFIL, perfil);
            return perfil;
        }
    } catch (error) {
        console.warn("No se pudo cargar el perfil del servidor:", error.message);
    }

    return perfilBase();
}

// Valida, envía al servidor y guarda localmente los cambios del perfil.
export async function guardarPerfil(cambios) {
    revisionPerfil++;

    const perfil = crearPerfil(mezclar(perfilBase(), cambios, CAMPOS_EDITABLES));
    if (!perfil.nombre) {
        throw new Error("Escribí un nombre.");
    }

    await solicitarAPI("/api/perfil", { method: "PUT", body: perfil });

    if (!escribirJSON(CLAVE_PERFIL, perfil)) {
        throw new Error(
            "No se pudo guardar el perfil en este navegador (foto demasiado pesada o almacenamiento lleno).",
        );
    }
    return perfil;
}
