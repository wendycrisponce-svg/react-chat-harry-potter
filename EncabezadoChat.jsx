import { obtenerTextoEstado } from "../utils/formato";
import Avatar from "./Avatar";

// Encabezado de la conversación: foto, nombre, estado y "escribiendo...".
// Si contacto es null muestra el estado inicial ("Seleccioná un chat").
export default function EncabezadoChat({ contacto, escribiendo = false, alVolver }) {
    const estado = contacto ? (contacto.estado || "disponible").replace(/\s+/g, "-") : undefined;

    return (
        <header className="chat-header vidrio d-flex align-items-center gap-3 px-3 py-2 border-bottom border-2 shadow-sm position-relative z-2">
            {/* Volver a la lista (solo pantalla chica) */}
            {alVolver && (
                <button
                    type="button"
                    className="btn btn-icono rounded-circle p-0 d-inline-flex align-items-center justify-content-center d-lg-none"
                    aria-label="Volver a la lista de chats"
                    onClick={alVolver}
                >
                    <i className="bi bi-arrow-left fs-5"></i>
                </button>
            )}

            <div className="position-relative flex-shrink-0">
                <Avatar
                    key={contacto?.fotoUrl}
                    fotoUrl={contacto?.fotoUrl}
                    alt={contacto ? `Foto de ${contacto.nombre}` : ""}
                    className="avatar rounded-circle object-fit-cover"
                />
                <span
                    className="estado-punto position-absolute bottom-0 end-0 rounded-circle border border-2"
                    data-estado={estado}
                ></span>
            </div>

            <div className="flex-grow-1 overflow-hidden">
                <h2 className="pj-nombre h5 fw-normal mb-0 text-truncate">
                    {contacto ? contacto.nombre : "Seleccioná un chat"}
                </h2>
                <small className="d-block text-body-secondary">
                    {contacto ? obtenerTextoEstado(contacto.estado) : ""}
                </small>

                <div className="escribiendo small fst-italic" hidden={!escribiendo}>
                    escribiendo
                    <span
                        className="spinner-grow spinner-grow-sm ms-1 align-middle"
                        aria-hidden="true"
                    ></span>
                </div>
            </div>
        </header>
    );
}
