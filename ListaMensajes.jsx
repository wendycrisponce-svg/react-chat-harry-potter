import { useEffect, useRef, useState } from "react";
import Mensaje from "./Mensaje";

// Zona con todos los mensajes de la conversación.
export default function ListaMensajes({ mensajes, cargando, error, alReaccionar, alEliminar }) {
    // Id del mensaje que tiene abierta la barra de reacciones (solo uno a la vez).
    const [abiertoId, setAbiertoId] = useState(null);
    const contenedor = useRef(null);
    const cantidadAnterior = useRef(0);

    // Cada vez que hay más mensajes, baja hasta el último.
    // La primera vez salta directo; después se desplaza suavemente.
    useEffect(() => {
        const ultimo = contenedor.current?.lastElementChild;
        if (ultimo && mensajes.length > 0) {
            ultimo.scrollIntoView({
                behavior: cantidadAnterior.current === 0 ? "auto" : "smooth",
                block: "end",
            });
        }
        cantidadAnterior.current = mensajes.length;
    }, [mensajes.length]);

    async function reaccionar(mensaje, emoji) {
        setAbiertoId(null);
        await alReaccionar(mensaje, emoji);
    }

    async function eliminar(mensaje) {
        setAbiertoId(null);
        await alEliminar(mensaje);
    }

    let contenido;
    if (error) {
        contenido = <p className="text-danger text-center">{error}</p>;
    } else if (cargando) {
        contenido = <p className="text-center text-body-secondary">Cargando mensajes...</p>;
    } else if (mensajes.length === 0) {
        contenido = (
            <p className="text-center text-body-secondary mensaje-vacio">
                Todavía no hay mensajes.
            </p>
        );
    } else {
        contenido = mensajes.map((mensaje) => (
            <Mensaje
                key={mensaje._id ?? "provisional"}
                mensaje={mensaje}
                abierto={abiertoId === mensaje._id}
                alAlternar={() =>
                    setAbiertoId((actual) => (actual === mensaje._id ? null : mensaje._id))
                }
                alReaccionar={(emoji) => reaccionar(mensaje, emoji)}
                alEliminar={() => eliminar(mensaje)}
            />
        ));
    }

    return (
        <div
            ref={contenedor}
            className="flex-grow-1 overflow-auto d-flex flex-column gap-2 p-3"
            role="log"
            aria-live="polite"
        >
            {contenido}
        </div>
    );
}
