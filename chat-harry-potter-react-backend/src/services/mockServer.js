// mockServer.js
// "Backend de mentira" que corre dentro del navegador, para poder publicar la
// app en Netlify (plan gratis, solo archivos estáticos) sin servidor propio.
//
// Responde a las MISMAS rutas que el backend real, con la misma forma de datos,
// y guarda todo en localStorage. Por eso los componentes no notan la diferencia.
//
// Rutas soportadas:
//   POST   /api/auth/login
//   GET    /api/contactos
//   GET    /api/mensajes/:contactoId
//   POST   /api/mensajes                   { contacto, texto }
//   PUT    /api/mensajes/leer/:contactoId
//   PUT    /api/mensajes/:id/reaccion      { reaccion }
//   DELETE /api/mensajes/:id
//   GET    /api/perfil
//   PUT    /api/perfil

import {
    CLAVE_TOKEN,
    escribirJSON,
    leerJSON,
    leerTexto,
} from "./almacenamiento";
import { crearError } from "./errores";
import { CONTACTOS_BASE, RESPUESTAS, USUARIO_DEMO } from "./mockData";

const CLAVE_DB = "chatapp_mock_db";

// Si localStorage no está disponible, la base vive en memoria mientras la
// pestaña esté abierta.
let dbEnMemoria = null;

const MIN_RESPUESTA_MS = 1200;
const RANGO_RESPUESTA_MS = 1300;

// ---------------------------------------------------------------------------
// "Base de datos"
// ---------------------------------------------------------------------------

function nuevoId() {
    return `m${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
}

function crearDBInicial() {
    const ahora = Date.now();
    const mensajes = [];

    CONTACTOS_BASE.forEach((contacto) => {
        contacto.mensajesIniciales.forEach((m) => {
            mensajes.push({
                _id: nuevoId(),
                contacto: contacto._id,
                autor: m.autor,
                texto: m.texto,
                fecha: new Date(ahora - m.haceMin * 60 * 1000).toISOString(),
                estado: m.autor === "usuario" ? "leido" : "recibido",
                reaccion: null,
                eliminado: false,
                leido: !m.noLeido,
            });
        });
    });

    return {
        mensajes,
        pendientes: [], // respuestas de personajes que todavía "están escribiendo"
        perfil: {
            _id: USUARIO_DEMO._id,
            nombre: USUARIO_DEMO.nombre,
            descripcion: USUARIO_DEMO.descripcion,
            estado: USUARIO_DEMO.estado,
            fotoUrl: USUARIO_DEMO.fotoUrl,
        },
    };
}

function leerDB() {
    const guardada = leerJSON(CLAVE_DB) ?? dbEnMemoria;
    if (guardada && Array.isArray(guardada.mensajes)) return guardada;
    const inicial = crearDBInicial();
    guardarDB(inicial);
    return inicial;
}

function guardarDB(db) {
    dbEnMemoria = db;
    escribirJSON(CLAVE_DB, db);
}

// ---------------------------------------------------------------------------
// Utilidades
// ---------------------------------------------------------------------------

const pausa = (ms) => new Promise((resolver) => setTimeout(resolver, ms));

const porFecha = (a, b) => new Date(a.fecha) - new Date(b.fecha);

function mensajesDe(db, contactoId) {
    return db.mensajes.filter((m) => m.contacto === contactoId).sort(porFecha);
}

function elegirRespuesta(contactoId, textoUsuario) {
    const datos = RESPUESTAS[contactoId];
    if (!datos) return "...";
    const esSaludo = /\b(hola|buenas|buen d[ií]a|hey|holi)\b/i.test(textoUsuario);
    const lista = esSaludo ? datos.saludos : datos.respuestas;
    return lista[Math.floor(Math.random() * lista.length)];
}

// Entrega las respuestas cuya hora ya llegó. Se llama en cada solicitud, así
// funciona aunque el usuario recargue la página mientras "escribían".
function procesarPendientes(db) {
    const ahora = Date.now();
    const listas = db.pendientes.filter((p) => p.llegaEn <= ahora);
    if (listas.length === 0) return;

    listas.forEach((p) => {
        db.mensajes.push({
            _id: nuevoId(),
            contacto: p.contacto,
            autor: "contacto",
            texto: p.texto,
            fecha: new Date(p.llegaEn).toISOString(),
            estado: "recibido",
            reaccion: null,
            eliminado: false,
            leido: false,
        });
        // Cuando el personaje contesta, sus mensajes anteriores quedan "leídos".
        db.mensajes.forEach((m) => {
            if (m.contacto === p.contacto && m.autor === "usuario") m.estado = "leido";
        });
    });

    db.pendientes = db.pendientes.filter((p) => p.llegaEn > ahora);
    guardarDB(db);
}

// ---------------------------------------------------------------------------
// Rutas
// ---------------------------------------------------------------------------

function iniciarSesion(body) {
    const usuario = String(body?.usuario ?? "").trim().toLowerCase();
    const clave = String(body?.clave ?? "");

    if (usuario !== USUARIO_DEMO.usuario || clave !== USUARIO_DEMO.clave) {
        throw crearError("Usuario o contraseña incorrectos.", 401);
    }

    const db = leerDB();
    return {
        token: `demo-${nuevoId()}`,
        usuario: { ...db.perfil },
    };
}

function listarContactos(db) {
    return CONTACTOS_BASE.map((contacto) => {
        const lista = mensajesDe(db, contacto._id);
        const ultimo = lista[lista.length - 1];
        const noLeidos = lista.filter(
            (m) => m.autor === "contacto" && !m.leido && !m.eliminado,
        ).length;

        return {
            _id: contacto._id,
            nombre: contacto.nombre,
            fotoUrl: contacto.fotoUrl,
            estado: contacto.estado,
            casa: contacto.casa,
            tema: contacto.tema,
            ultimoMensaje: ultimo
                ? {
                      texto: ultimo.texto,
                      fecha: ultimo.fecha,
                      autor: ultimo.autor,
                      eliminado: ultimo.eliminado,
                  }
                : null,
            mensajesNoLeidos: noLeidos,
        };
    });
}

function enviarMensaje(db, body) {
    const contactoId = body?.contacto;
    const texto = String(body?.texto ?? "").trim();

    if (!CONTACTOS_BASE.some((c) => c._id === contactoId)) {
        throw crearError("No se encontró el contacto.", 404);
    }
    if (!texto) {
        throw crearError("El mensaje no puede estar vacío.", 400);
    }

    const mensaje = {
        _id: nuevoId(),
        contacto: contactoId,
        autor: "usuario",
        texto,
        fecha: new Date().toISOString(),
        estado: "entregado",
        reaccion: null,
        eliminado: false,
        leido: true,
    };
    db.mensajes.push(mensaje);

    db.pendientes.push({
        contacto: contactoId,
        texto: elegirRespuesta(contactoId, texto),
        llegaEn: Date.now() + MIN_RESPUESTA_MS + Math.random() * RANGO_RESPUESTA_MS,
    });

    guardarDB(db);
    return mensaje;
}

function marcarLeidos(db, contactoId) {
    db.mensajes.forEach((m) => {
        if (m.contacto === contactoId && m.autor === "contacto") m.leido = true;
    });
    guardarDB(db);
    return { ok: true };
}

function buscarMensaje(db, id) {
    const mensaje = db.mensajes.find((m) => m._id === id);
    if (!mensaje) throw crearError("No se encontró el mensaje.", 404);
    return mensaje;
}

function reaccionar(db, id, body) {
    const mensaje = buscarMensaje(db, id);
    mensaje.reaccion = body?.reaccion ?? null;
    guardarDB(db);
    return mensaje;
}

function eliminar(db, id) {
    const mensaje = buscarMensaje(db, id);
    mensaje.eliminado = true;
    mensaje.reaccion = null;
    guardarDB(db);
    return { ok: true };
}

function actualizarPerfil(db, body) {
    db.perfil = { ...db.perfil, ...body, _id: db.perfil._id };
    guardarDB(db);
    return db.perfil;
}

// ---------------------------------------------------------------------------
// Entrada principal: misma firma que usa solicitarAPI
// ---------------------------------------------------------------------------

export async function responderMock(ruta, { method = "GET", body } = {}) {
    // Simula la demora de una red real.
    await pausa(120 + Math.random() * 180);

    const verbo = method.toUpperCase();
    const partes = ruta
        .split("?")[0]
        .split("/")
        .filter(Boolean)
        .map(decodeURIComponent);
    const [raiz, recurso, a, b] = partes;

    if (raiz !== "api") throw crearError("No se encontró lo solicitado.", 404);

    // El login es la única ruta pública.
    if (recurso === "auth" && a === "login" && verbo === "POST") {
        return iniciarSesion(body);
    }

    // Todo lo demás exige sesión, igual que el backend real.
    if (!leerTexto(CLAVE_TOKEN)) {
        throw crearError("Credenciales o sesión inválidas.", 401);
    }

    const db = leerDB();
    procesarPendientes(db);

    if (recurso === "contactos" && verbo === "GET") return listarContactos(db);

    if (recurso === "mensajes") {
        if (verbo === "POST" && !a) return enviarMensaje(db, body);
        if (verbo === "PUT" && a === "leer" && b) return marcarLeidos(db, b);
        if (verbo === "PUT" && a && b === "reaccion") return reaccionar(db, a, body);
        if (verbo === "DELETE" && a) return eliminar(db, a);
        if (verbo === "GET" && a) {
            if (!CONTACTOS_BASE.some((c) => c._id === a)) {
                throw crearError("No se encontró el contacto.", 404);
            }
            return mensajesDe(db, a);
        }
    }

    if (recurso === "perfil") {
        if (verbo === "GET") return db.perfil;
        if (verbo === "PUT") return actualizarPerfil(db, body);
    }

    throw crearError("No se encontró lo solicitado.", 404);
}
