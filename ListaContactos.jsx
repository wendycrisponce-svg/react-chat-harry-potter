import { obtenerDescripcionContacto } from "../utils/formato";
import ContactoItem from "./ContactoItem";

// Lista de contactos con sus tres estados posibles: cargando, error o con datos.
// El buscador filtra por nombre o descripción.
export default function ListaContactos({
    contactos,
    cargando,
    error,
    busqueda,
    activoId,
    alSeleccionar,
    alReintentar,
}) {
    if (cargando && contactos.length === 0) {
        return <p className="text-center p-4 mb-0 text-body-secondary">Cargando contactos...</p>;
    }

    if (error && contactos.length === 0) {
        return (
            <>
                <p className="text-danger text-center pt-4 px-3 mb-2">
                    Error al cargar los contactos: {error}
                </p>
                <button
                    type="button"
                    className="btn btn-outline-secondary btn-sm d-block mx-auto"
                    onClick={alReintentar}
                >
                    Reintentar
                </button>
            </>
        );
    }

    const termino = busqueda.trim().toLowerCase();
    const filtrados = contactos.filter(
        (contacto) =>
            (contacto.nombre || "").toLowerCase().includes(termino) ||
            obtenerDescripcionContacto(contacto).toLowerCase().includes(termino),
    );

    return (
        <>
            <div className="list-group list-group-flush">
                {filtrados.map((contacto) => (
                    <ContactoItem
                        key={contacto._id}
                        contacto={contacto}
                        activo={contacto._id === activoId}
                        alSeleccionar={alSeleccionar}
                    />
                ))}
            </div>

            {filtrados.length === 0 && termino && (
                <p className="text-body-secondary text-center p-4 mb-0">
                    No encontramos ese personaje.
                </p>
            )}
        </>
    );
}
