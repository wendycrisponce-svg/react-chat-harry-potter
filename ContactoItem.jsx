import {
    formatearFecha,
    obtenerDescripcionContacto,
    obtenerTextoEstado,
    obtenerTextoUltimoMensaje,
} from "../utils/formato";
import Avatar from "./Avatar";

// Una fila de la lista de contactos (reemplaza a crearTarjetaContacto de index.js).
// Recibe todo por props: no sabe de dónde vienen los datos ni qué pasa al hacer clic.
export default function ContactoItem({ contacto, activo, alSeleccionar }) {
    const descripcion = obtenerDescripcionContacto(contacto);
    const noLeidos = Number(contacto.mensajesNoLeidos);

    function alHacerClic(evento) {
        evento.preventDefault();
        alSeleccionar(contacto._id);
    }

    return (
        <a
            href="#"
            onClick={alHacerClic}
            className={`list-group-item list-group-item-action text-body contacto d-flex align-items-center gap-3 p-3${activo ? " active" : ""}`}
            aria-current={activo ? "true" : "false"}
            data-casa={contacto.casa || ""}
            data-estado={contacto.estado || ""}
            data-tema={contacto.tema || contacto.slug || contacto.id || undefined}
        >
            <div className="avatar-wrap position-relative flex-shrink-0">
                <Avatar
                    key={contacto.fotoUrl}
                    fotoUrl={contacto.fotoUrl}
                    alt={`Foto de ${contacto.nombre}`}
                    className={`avatar avatar-lista rounded-circle object-fit-cover${contacto.casa ? " border border-3" : ""}`}
                    width={52}
                    height={52}
                />
                <span
                    className="estado-punto position-absolute bottom-0 end-0 rounded-circle border border-2"
                    data-estado={contacto.estado || ""}
                    title={obtenerTextoEstado(contacto.estado)}
                ></span>
            </div>

            <div className="flex-grow-1 overflow-hidden">
                <div className="d-flex justify-content-between align-items-baseline gap-2">
                    <span className="contacto-nombre fs-5 lh-sm text-truncate">{contacto.nombre}</span>
                    <time className="contacto-hora small text-body-secondary flex-shrink-0">
                        {formatearFecha(contacto.ultimoMensaje?.fecha)}
                    </time>
                </div>

                {descripcion && (
                    <p className="contacto-descripcion text-warning-emphasis text-truncate small mb-1">
                        {descripcion}
                    </p>
                )}

                <div className="d-flex justify-content-between align-items-center gap-2">
                    <p className="contacto-ultimo text-body-secondary text-truncate small mb-0">
                        {obtenerTextoUltimoMensaje(contacto)}
                    </p>
                    {Number.isFinite(noLeidos) && noLeidos > 0 && (
                        <span className="badge-no-leidos badge rounded-pill flex-shrink-0">
                            {noLeidos}
                        </span>
                    )}
                </div>
            </div>
        </a>
    );
}
