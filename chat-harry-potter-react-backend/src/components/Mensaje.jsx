import { TILDES_ESTADO, formatearFecha } from "../utils/formato";

const REACCIONES = ["👍", "❤️", "😂", "😮", "😢"];

// Una burbuja de mensaje (reemplaza a los <template> del HTML y a crearMensaje).
// Un SOLO componente sirve para los mensajes del usuario y del personaje:
// lo único que cambia es la clase y el lado de la pantalla, según "autor".
export default function Mensaje({ mensaje, abierto, alAlternar, alReaccionar, alEliminar }) {
    const esUsuario = mensaje.autor === "usuario";
    const eliminado = Boolean(mensaje.eliminado);
    // Los mensajes provisionales (todavía sin _id) y los eliminados no tienen acciones.
    const puedeActuar = Boolean(mensaje._id) && !eliminado;

    let claseBurbuja = "burbuja border rounded-4 px-3 py-2 text-break shadow-sm mw-100";
    if (eliminado) {
        claseBurbuja += " burbuja-eliminada bg-transparent text-body-secondary fst-italic";
    } else if (esUsuario) {
        claseBurbuja += " burbuja-usuario bg-body-secondary";
    } else {
        claseBurbuja += " burbuja-pj";
    }

    function alApretarTecla(evento) {
        if (evento.key === "Enter" || evento.key === " ") {
            evento.preventDefault();
            alAlternar();
        }
    }

    return (
        <div
            className={`mensaje${esUsuario ? "" : " mensaje-pj"} position-relative d-flex flex-column ${
                esUsuario ? "align-items-end align-self-end" : "align-items-start align-self-start"
            }${mensaje.provisional ? " opacity-75" : ""}`}
            data-id={mensaje._id}
        >
            <div
                className={claseBurbuja}
                tabIndex={0}
                onClick={puedeActuar ? alAlternar : undefined}
                onKeyDown={puedeActuar ? alApretarTecla : undefined}
            >
                <span className="texto-mensaje">
                    {eliminado ? "🚫 Mensaje eliminado" : mensaje.texto || ""}
                </span>
                <div className="text-end mt-1">
                    <small className="hora-mensaje text-body-secondary">
                        {formatearFecha(mensaje.fecha)}
                    </small>
                    {esUsuario && (
                        <span
                            className={`estado-mensaje small lh-1 ms-1${mensaje.estado === "leido" ? " text-info" : ""}`}
                        >
                            {TILDES_ESTADO[mensaje.estado] || ""}
                        </span>
                    )}
                </div>
            </div>

            <span className="reaccion-mensaje badge rounded-pill bg-body-secondary border mx-2">
                {mensaje.reaccion && !eliminado ? mensaje.reaccion : ""}
            </span>

            {/* Barra de reacciones: solo se dibuja cuando el mensaje está "abierto". */}
            {puedeActuar && abierto && (
                <div
                    className={`acciones-mensaje d-flex align-items-center gap-1 position-absolute bottom-100 ${
                        esUsuario ? "end-0" : "start-0"
                    } bg-body-tertiary border rounded-pill shadow-sm p-1 aparecer`}
                >
                    {REACCIONES.map((emoji) => (
                        <button
                            key={emoji}
                            type="button"
                            className="btn btn-icono rounded-circle p-0 btn-reaccion"
                            data-emoji={emoji}
                            aria-label={`Reaccionar con ${emoji}`}
                            onClick={() => alReaccionar(emoji)}
                        >
                            {emoji}
                        </button>
                    ))}
                    <button
                        type="button"
                        className="btn btn-icono rounded-circle p-0 btn-eliminar text-danger"
                        aria-label="Eliminar mensaje"
                        onClick={alEliminar}
                    >
                        <i className="bi bi-trash3"></i>
                    </button>
                </div>
            )}
        </div>
    );
}
