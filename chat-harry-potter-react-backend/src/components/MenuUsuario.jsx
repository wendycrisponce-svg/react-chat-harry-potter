import { useEffect, useRef, useState } from "react";

const ICONO_PERFIL =
    "M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3Zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z";

// Menú desplegable del usuario. En el original lo manejaba el JavaScript de
// Bootstrap; acá lo controla un estado (abierto / cerrado).
export default function MenuUsuario({ alIrAPerfil, alCerrarSesion }) {
    const [abierto, setAbierto] = useState(false);
    const contenedor = useRef(null);

    // Mientras está abierto, se cierra al hacer clic afuera o al apretar Escape.
    useEffect(() => {
        if (!abierto) return undefined;

        function alHacerClic(evento) {
            if (contenedor.current && !contenedor.current.contains(evento.target)) {
                setAbierto(false);
            }
        }
        function alApretarTecla(evento) {
            if (evento.key === "Escape") setAbierto(false);
        }

        document.addEventListener("pointerdown", alHacerClic);
        document.addEventListener("keydown", alApretarTecla);
        return () => {
            document.removeEventListener("pointerdown", alHacerClic);
            document.removeEventListener("keydown", alApretarTecla);
        };
    }, [abierto]);

    function elegir(accion) {
        setAbierto(false);
        accion();
    }

    return (
        <div className="dropdown" ref={contenedor}>
            <button
                type="button"
                className="btn btn-dark btn-sm d-inline-flex align-items-center p-2 border-warning border-opacity-75"
                aria-expanded={abierto}
                aria-label="Menú de usuario"
                onClick={() => setAbierto((valorActual) => !valorActual)}
            >
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                    <path d={ICONO_PERFIL} />
                </svg>
            </button>

            <ul
                className={`dropdown-menu dropdown-menu-end bg-body-tertiary border shadow${abierto ? " show" : ""}`}
                data-bs-popper={abierto ? "static" : undefined}
            >
                <li>
                    <button
                        type="button"
                        className="dropdown-item d-flex align-items-center gap-2"
                        onClick={() => elegir(alIrAPerfil)}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                            <path d={ICONO_PERFIL} />
                        </svg>
                        Mi perfil
                    </button>
                </li>
                <li>
                    <hr className="dropdown-divider" />
                </li>
                <li>
                    <button
                        type="button"
                        className="dropdown-item d-flex align-items-center gap-2 text-danger-emphasis"
                        onClick={() => elegir(alCerrarSesion)}
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                            <path
                                fillRule="evenodd"
                                d="M10 12.5a.5.5 0 0 1-.5.5h-8a.5.5 0 0 1-.5-.5v-9a.5.5 0 0 1 .5-.5h8a.5.5 0 0 1 .5.5v2a.5.5 0 0 0 1 0v-2A1.5 1.5 0 0 0 9.5 2h-8A1.5 1.5 0 0 0 0 3.5v9A1.5 1.5 0 0 0 1.5 14h8a1.5 1.5 0 0 0 1.5-1.5v-2a.5.5 0 0 0-1 0z"
                            />
                            <path
                                fillRule="evenodd"
                                d="M15.854 8.354a.5.5 0 0 0 0-.708l-3-3a.5.5 0 0 0-.708.708L14.293 7.5H5.5a.5.5 0 0 0 0 1h8.793l-2.147 2.146a.5.5 0 0 0 .708.708z"
                            />
                        </svg>
                        Cerrar sesión
                    </button>
                </li>
            </ul>
        </div>
    );
}
