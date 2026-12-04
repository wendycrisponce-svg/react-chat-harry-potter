import { useState } from "react";
import ConversacionActiva from "../components/ConversacionActiva";
import ConversacionVacia from "../components/ConversacionVacia";
import FondoMagico from "../components/FondoMagico";
import ListaContactos from "../components/ListaContactos";
import MenuUsuario from "../components/MenuUsuario";
import { useAnchoSidebar } from "../hooks/useAnchoSidebar";
import { useAuth } from "../hooks/useAuth";
import { useClaseEnBody } from "../hooks/useClaseEnBody";
import { useContactos } from "../hooks/useContactos";

// Pantalla principal (migración de index.html + conversacion.html + split-chat.js).
//
// En el original eran dos páginas distintas que se mostraban juntas en pantallas
// grandes. Acá hay UNA sola y un estado, "contactoId", decide qué se ve:
//   - pantalla grande: lista y conversación lado a lado
//   - pantalla chica: o la lista (contactoId == null) o la conversación
export default function ChatPage({ alIrAPerfil }) {
    const { cerrarSesion } = useAuth();
    const { contactos, cargando, error, recargar, actualizar } = useContactos();
    const { sidebarRef, arrastrando, propsDivisor } = useAnchoSidebar();

    const [contactoId, setContactoId] = useState(null);
    const [busqueda, setBusqueda] = useState("");

    useClaseEnBody("overflow-hidden");

    // El contacto activo se DERIVA de la lista y del id: no hace falta otro estado.
    const contacto = contactos.find((c) => c._id === contactoId);
    const hayContacto = contactoId !== null;

    let panel;
    if (!hayContacto) {
        panel = <ConversacionVacia />;
    } else if (contacto) {
        panel = (
            <ConversacionActiva
                key={contacto._id}
                contacto={contacto}
                alVolver={() => setContactoId(null)}
                alActualizar={actualizar}
            />
        );
    } else {
        panel = (
            <ConversacionVacia
                mensaje={cargando ? "Cargando conversación..." : "No se encontró el contacto."}
            />
        );
    }

    return (
        <>
            <FondoMagico conPersonaje />

            <div className="container-fluid p-0">
                <div className="row g-0 flex-nowrap">
                    {/* ============ Columna izquierda: lista de contactos ============ */}
                    <aside
                        ref={sidebarRef}
                        className={`${hayContacto ? "d-none d-lg-flex" : "d-flex"} col-12 col-lg-auto columna-contactos-ajustable flex-column vh-100 bg-body-tertiary bg-opacity-75 vidrio position-relative z-2`}
                    >
                        <header className="app-header vidrio position-relative z-3 shadow-sm bg-body-tertiary bg-opacity-75 border-bottom p-3">
                            <div className="d-flex justify-content-between align-items-center mb-3">
                                <h1 className="app-titulo fs-3 fw-bold mb-0">Hogwarts Chat</h1>
                                <MenuUsuario
                                    alIrAPerfil={alIrAPerfil}
                                    alCerrarSesion={cerrarSesion}
                                />
                            </div>

                            <input
                                type="search"
                                className="form-control bg-body bg-opacity-75"
                                placeholder="Buscar personaje…"
                                aria-label="Buscar personaje"
                                value={busqueda}
                                onChange={(e) => setBusqueda(e.target.value)}
                            />
                        </header>

                        <div className="flex-grow-1 overflow-auto">
                            <ListaContactos
                                contactos={contactos}
                                cargando={cargando}
                                error={error}
                                busqueda={busqueda}
                                activoId={contactoId}
                                alSeleccionar={setContactoId}
                                alReintentar={recargar}
                            />
                        </div>
                    </aside>

                    {/* Divisor arrastrable (solo escritorio) */}
                    <div
                        className={`divisor-columnas d-none d-lg-flex align-items-center justify-content-center position-relative z-2${arrastrando ? " arrastrando" : ""}`}
                        role="separator"
                        aria-orientation="vertical"
                        aria-label="Ajustar ancho de la lista de contactos"
                        title="Arrastrá para ajustar el ancho (doble clic para restablecer)"
                        {...propsDivisor}
                    ></div>

                    {/* ============ Columna derecha: conversación ============ */}
                    <main className={`${hayContacto ? "" : "d-none d-lg-block"} col flex-grow-1 p-0`}>
                        <div className="chat d-flex flex-column w-100 mw-100 mx-auto">{panel}</div>
                    </main>
                </div>
            </div>
        </>
    );
}
