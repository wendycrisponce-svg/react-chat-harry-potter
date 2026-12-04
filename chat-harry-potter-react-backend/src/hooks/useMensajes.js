import { useCallback, useEffect, useRef, useState } from "react";
import { solicitarAPI } from "../services/api";

// Cuántas veces y cada cuánto se consulta si el personaje ya respondió.
const INTENTOS_RESPUESTA = 10;
const PAUSA_RESPUESTA_MS = 1000;

const pausar = (ms) => new Promise((resolver) => setTimeout(resolver, ms));

async function obtenerMensajes(contactoId) {
    const respuesta = await solicitarAPI(`/api/mensajes/${encodeURIComponent(contactoId)}`);
    const mensajes = Array.isArray(respuesta) ? respuesta : respuesta?.mensajes;
    if (!Array.isArray(mensajes)) {
        throw new Error("No se pudieron interpretar los mensajes.");
    }
    return [...mensajes].sort((a, b) => new Date(a.fecha) - new Date(b.fecha));
}

async function marcarLeidos(contactoId) {
    try {
        await solicitarAPI(`/api/mensajes/leer/${encodeURIComponent(contactoId)}`, {
            method: "PUT",
        });
    } catch (error) {
        console.warn("No se pudieron marcar los mensajes como leídos:", error.message);
    }
}

// Toda la lógica de una conversación (migración de conversacion.js y
// acciones-mensaje.js). El componente que lo usa solo dibuja lo que devuelve.
//
// alActualizar: función opcional que se llama cuando cambia el último mensaje
// o los no leídos, para que la lista de contactos se refresque.
export function useMensajes(contactoId, alActualizar) {
    const [mensajes, setMensajes] = useState([]);
    const [cargando, setCargando] = useState(true);
    const [error, setError] = useState(null);
    const [escribiendo, setEscribiendo] = useState(false);

    // true mientras el componente está en pantalla. Sirve para dejar de
    // consultar (y de actualizar el estado) si el usuario cambia de chat.
    const montado = useRef(true);

    // Al abrir la conversación: marca como leídos y trae el historial.
    useEffect(() => {
        montado.current = true;

        async function cargar() {
            try {
                await marcarLeidos(contactoId);
                const lista = await obtenerMensajes(contactoId);
                if (!montado.current) return;
                setMensajes(lista);
                if (alActualizar) alActualizar();
            } catch (e) {
                if (montado.current) setError(e.message);
            } finally {
                if (montado.current) setCargando(false);
            }
        }
        cargar();

        // Función de limpieza: React la ejecuta al salir de la conversación.
        return () => {
            montado.current = false;
        };
    }, [contactoId, alActualizar]);

    // Envía un mensaje. Si falla ANTES de guardarse lanza el error, para que el
    // formulario pueda devolverle el texto al usuario.
    const enviar = useCallback(
        async (texto) => {
            const cantidadAntes = mensajes.length;

            // Consulta cada segundo hasta que llega la respuesta del personaje.
            async function esperarRespuesta() {
                for (let intento = 0; intento < INTENTOS_RESPUESTA; intento++) {
                    const lista = await obtenerMensajes(contactoId);
                    if (!montado.current) return false;

                    const ultimo = lista[lista.length - 1];
                    const llegoRespuesta =
                        lista.length > cantidadAntes + 1 && ultimo?.autor === "contacto";

                    setMensajes(lista);
                    if (llegoRespuesta) return true;

                    await pausar(PAUSA_RESPUESTA_MS);
                }
                return false;
            }

            // Mensaje provisional: aparece al instante, antes de la respuesta del servidor.
            setMensajes((previos) => [
                ...previos,
                {
                    autor: "usuario",
                    texto,
                    estado: "pendiente",
                    fecha: new Date().toISOString(),
                    provisional: true,
                },
            ]);
            setEscribiendo(true);

            let guardado = false;
            try {
                await solicitarAPI("/api/mensajes", {
                    method: "POST",
                    body: { contacto: contactoId, texto },
                });
                guardado = true;

                const llego = await esperarRespuesta();
                if (llego && montado.current) await marcarLeidos(contactoId);
            } catch (e) {
                if (!guardado) {
                    if (montado.current) {
                        setMensajes((previos) => previos.filter((m) => !m.provisional));
                    }
                    alert(`No se pudo enviar el mensaje: ${e.message}`);
                    throw e;
                }
                alert(
                    `El mensaje se envió, pero no se pudo actualizar la conversación: ${e.message}`,
                );
            } finally {
                if (montado.current) setEscribiendo(false);
                if (alActualizar) alActualizar();
            }
        },
        [contactoId, mensajes.length, alActualizar],
    );

    // Reacciona con un emoji; si ya tenía ese mismo emoji, lo quita.
    const reaccionar = useCallback(async (mensaje, emoji) => {
        const nuevaReaccion = mensaje.reaccion === emoji ? null : emoji;
        try {
            await solicitarAPI(`/api/mensajes/${encodeURIComponent(mensaje._id)}/reaccion`, {
                method: "PUT",
                body: { reaccion: nuevaReaccion },
            });
            // Actualiza SOLO ese mensaje, sin tocar el resto de la lista.
            setMensajes((previos) =>
                previos.map((m) =>
                    m._id === mensaje._id ? { ...m, reaccion: nuevaReaccion } : m,
                ),
            );
        } catch (e) {
            alert(`No se pudo guardar la reacción: ${e.message}`);
        }
    }, []);

    const eliminar = useCallback(
        async (mensaje) => {
            if (!confirm("¿Eliminar este mensaje?")) return;
            try {
                await solicitarAPI(`/api/mensajes/${encodeURIComponent(mensaje._id)}`, {
                    method: "DELETE",
                });
                setMensajes((previos) =>
                    previos.map((m) =>
                        m._id === mensaje._id ? { ...m, eliminado: true, reaccion: null } : m,
                    ),
                );
                if (alActualizar) alActualizar();
            } catch (e) {
                alert(`No se pudo eliminar el mensaje: ${e.message}`);
            }
        },
        [alActualizar],
    );

    return { mensajes, cargando, error, escribiendo, enviar, reaccionar, eliminar };
}
