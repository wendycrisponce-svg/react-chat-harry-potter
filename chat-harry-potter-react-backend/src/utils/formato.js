// formato.js
// Funciones puras de formato (migración de utils.js y partes de index.js).
// "Puras" = reciben datos y devuelven un resultado, sin tocar el DOM.

import { API_URL } from "../config";

const DESCRIPCIONES_PERSONAJES = {
    "Harry Potter": "Defensa Contra las Artes Oscuras, Quidditch y aventuras en Hogwarts.",
    "Hermione Granger": "Hechizos, libros de la biblioteca, pociones y normas de Hogwarts.",
    "Draco Malfoy": "Orgullo de Slytherin, pociones y rivalidades escolares.",
    "Severus Snape": "Pociones avanzadas, Artes Oscuras y disciplina estricta.",
    "Lord Voldemort": "Magia tenebrosa, ambición y secretos de Slytherin.",
    "Luna Lovegood": "Criaturas mágicas, misterios de Ravenclaw y teorías peculiares.",
    "Nymphadora Tonks": "Metamorfomagia, trabajo de Auror y humor de Hufflepuff.",
    "Rubeus Hagrid": "Criaturas mágicas, el Bosque Prohibido y té en su cabaña.",
};

export const TILDES_ESTADO = { enviado: "✓", entregado: "✓✓", leido: "✓✓" };

// Los archivos de /public se sirven desde la raíz del sitio (o desde BASE_URL).
function rutaPublica(ruta) {
    return `${import.meta.env.BASE_URL}${ruta.replace(/^\.?\/+/, "")}`;
}

export function rutaImagenPorDefecto() {
    return rutaPublica("img/harry.jpg");
}

export function resolverFoto(fotoUrl) {
    if (!fotoUrl) return rutaImagenPorDefecto();

    // URL absoluta o imagen embebida (la foto de perfil subida por el usuario).
    if (/^(https?:)?\/\//i.test(fotoUrl) || fotoUrl.startsWith("data:")) return fotoUrl;

    // El backend original guardaba rutas como:
    // "img/Harry potter Imagenes/harry.jpg" y
    // "ChatApp/assets/foto-perfil-paloma.jpg".
    // En React esas imágenes están dentro de /public, con una estructura más simple.
    const archivo = fotoUrl.split(/[\\/]/).pop().toLowerCase();
    const imagenesOriginales = {
        "harry.jpg": "img/harry.jpg",
        "hermione.jpg": "img/hermione.jpg",
        "draco.jpg": "img/draco.jpg",
        "snape.jpg": "img/snape.jpg",
        "voldemort.jpg": "img/voldemort.jpg",
        "luna.jpg": "img/luna.jpg",
        "tonks.jpg": "img/tonks.jpg",
        "hagrid.jpg": "img/hagrid.jpg",
        "foto-perfil-paloma.jpg": "assets/foto-perfil-paloma.jpg",
    };

    if (imagenesOriginales[archivo] && !/^(https?:)?\/\//i.test(fotoUrl)) {
        return rutaPublica(imagenesOriginales[archivo]);
    }

    // Imágenes que ya usan una ruta compatible con /public.
    if (/^\.{0,2}\/?(img|assets)\//.test(fotoUrl)) {
        return rutaPublica(fotoUrl.replace(/^\.{1,2}\//, ""));
    }

    // Cualquier otra ruta relativa la sirve el backend (si hay uno).
    if (API_URL) return `${API_URL}/${fotoUrl.replace(/^\/+/, "")}`;

    return rutaPublica(`img/${fotoUrl}`);
}

export function obtenerTextoEstado(estado) {
    const estados = {
        disponible: "Disponible",
        ocupado: "Ocupado",
        "no-molestar": "No molestar",
        "no molestar": "No molestar",
    };
    return estados[estado] || "Estado desconocido";
}

const TEMAS_PERSONAJE = [
    "harry",
    "hermione",
    "hagrid",
    "draco",
    "snape",
    "voldemort",
    "luna",
    "tonks",
];

// Devuelve el tema de color de un contacto (lo usa el CSS con data-tema).
export function obtenerTema(contacto) {
    const normalizar = (texto) =>
        String(texto || "")
            .normalize("NFD")
            .replace(/[\u0300-\u036f]/g, "")
            .toLowerCase();

    const tema = normalizar(contacto?.tema);
    if (TEMAS_PERSONAJE.includes(tema)) return tema;

    const nombre = normalizar(contacto?.nombre);
    return TEMAS_PERSONAJE.find((clave) => nombre.includes(clave)) || "";
}

// "14:05" si es de hoy, "Ayer 14:05", o "dd/mm/aaaa" si es más viejo.
export function formatearFecha(fecha) {
    if (!fecha) return "";

    const fechaMensaje = new Date(fecha);
    if (Number.isNaN(fechaMensaje.getTime())) return "";

    const ahora = new Date();
    const hoy = new Date(ahora.getFullYear(), ahora.getMonth(), ahora.getDate());
    const ayer = new Date(hoy);
    ayer.setDate(ayer.getDate() - 1);

    const diaMensaje = new Date(
        fechaMensaje.getFullYear(),
        fechaMensaje.getMonth(),
        fechaMensaje.getDate(),
    );

    const hora = fechaMensaje.toLocaleTimeString("es-AR", {
        hour: "2-digit",
        minute: "2-digit",
    });

    if (diaMensaje.getTime() === hoy.getTime()) return hora;
    if (diaMensaje.getTime() === ayer.getTime()) return `Ayer ${hora}`;

    return fechaMensaje.toLocaleDateString("es-AR", {
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
    });
}

export function obtenerDescripcionContacto(contacto) {
    return (
        contacto.descripcion ||
        contacto.personalidad ||
        contacto.bio ||
        DESCRIPCIONES_PERSONAJES[contacto.nombre] ||
        ""
    );
}

export function obtenerTextoUltimoMensaje(contacto) {
    const mensaje = contacto.ultimoMensaje;
    if (!mensaje) return "Todavía no hay mensajes.";
    if (mensaje.eliminado) return "Mensaje eliminado";
    if (mensaje.autor === "usuario") return `Vos: ${mensaje.texto}`;
    return mensaje.texto || "";
}

// Más reciente primero. No modifica el arreglo original.
export function ordenarContactosPorFecha(contactos) {
    const tiempo = (contacto) => {
        const fecha = contacto.ultimoMensaje?.fecha;
        return fecha ? new Date(fecha).getTime() : 0;
    };
    return [...contactos].sort((a, b) => tiempo(b) - tiempo(a));
}
