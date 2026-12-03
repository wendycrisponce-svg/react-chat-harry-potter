import EncabezadoChat from "./EncabezadoChat";
import FormularioMensaje from "./FormularioMensaje";

// Panel derecho cuando todavía no se eligió ningún contacto (pantallas grandes).
export default function ConversacionVacia({ mensaje = "Elegí un personaje de la lista para ver la conversación." }) {
    return (
        <>
            <EncabezadoChat contacto={null} />
            <div
                className="flex-grow-1 overflow-auto d-flex flex-column gap-2 p-3"
                role="log"
                aria-live="polite"
            >
                <p className="text-body-secondary text-center my-auto p-4">{mensaje}</p>
            </div>
            <FormularioMensaje bloqueado alEnviar={() => {}} />
        </>
    );
}
