import { useEffect, useRef, useState } from "react";

// Caja de texto + botón de enviar.
// "texto" es un estado: React guarda lo que el usuario escribe (input controlado).
export default function FormularioMensaje({ bloqueado = false, alEnviar }) {
    const [texto, setTexto] = useState("");
    const input = useRef(null);
    const estabaBloqueado = useRef(false);

    // Cuando termina de enviar (se desbloquea), devuelve el foco a la caja.
    useEffect(() => {
        if (estabaBloqueado.current && !bloqueado) input.current?.focus();
        estabaBloqueado.current = bloqueado;
    }, [bloqueado]);

    async function manejarEnvio(evento) {
        evento.preventDefault();
        const limpio = texto.trim();
        if (!limpio || bloqueado) return;

        setTexto("");
        try {
            await alEnviar(limpio);
        } catch {
            // No se pudo guardar: se le devuelve el texto para que no lo pierda.
            setTexto(limpio);
        }
    }

    return (
        <form
            className="vidrio bg-body-tertiary bg-opacity-75 border-top d-flex align-items-center gap-2 p-2 position-relative z-2"
            autoComplete="off"
            onSubmit={manejarEnvio}
        >
            <input
                ref={input}
                type="text"
                className="form-control rounded-pill"
                placeholder="Escribí un mensaje"
                aria-label="Escribí un mensaje"
                value={texto}
                onChange={(evento) => setTexto(evento.target.value)}
                disabled={bloqueado}
            />
            <button
                type="submit"
                className="btn btn-acento btn-icono rounded-circle p-0 d-inline-flex align-items-center justify-content-center flex-shrink-0"
                aria-label="Enviar mensaje"
                disabled={bloqueado}
            >
                <i className="bi bi-send-fill"></i>
            </button>
        </form>
    );
}
