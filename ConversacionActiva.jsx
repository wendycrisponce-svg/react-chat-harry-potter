import { useEffect } from "react";
import { useMensajes } from "../hooks/useMensajes";
import { obtenerTema } from "../utils/formato";
import EncabezadoChat from "./EncabezadoChat";
import FormularioMensaje from "./FormularioMensaje";
import ListaMensajes from "./ListaMensajes";

// Conversación con un contacto: junta encabezado + mensajes + formulario.
// ChatPage la dibuja con key={contacto._id}, así que al cambiar de chat React
// la destruye y crea una nueva con el estado limpio.
export default function ConversacionActiva({ contacto, alVolver, alActualizar }) {
    const { mensajes, cargando, error, escribiendo, enviar, reaccionar, eliminar } = useMensajes(
        contacto._id,
        alActualizar,
    );

    // El tema de color del personaje y el título de la pestaña viven fuera de
    // React (en <html> y <title>), por eso se sincronizan con un efecto.
    const tema = obtenerTema(contacto);
    useEffect(() => {
        const tituloAnterior = document.title;
        document.title = contacto.nombre;
        document.documentElement.dataset.tema = tema;

        return () => {
            document.title = tituloAnterior;
            delete document.documentElement.dataset.tema;
        };
    }, [contacto.nombre, tema]);

    return (
        <>
            <EncabezadoChat contacto={contacto} escribiendo={escribiendo} alVolver={alVolver} />
            <ListaMensajes
                mensajes={mensajes}
                cargando={cargando}
                error={error}
                alReaccionar={reaccionar}
                alEliminar={eliminar}
            />
            <FormularioMensaje bloqueado={escribiendo} alEnviar={enviar} />
        </>
    );
}
