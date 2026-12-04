import { useCallback, useEffect, useRef, useState } from "react";
import FondoMagico from "../components/FondoMagico";
import {
    MAX_DESCRIPCION,
    MAX_NOMBRE,
    cargarPerfil,
    estadoARadio,
    guardarPerfil,
    radioAEstado,
} from "../services/sesion";
import { resolverFoto } from "../utils/formato";
import { reducirImagen, validarArchivoImagen } from "../utils/imagen";

const OPCIONES_ESTADO = [
    { valor: "disponible", texto: "Disponible" },
    { valor: "ocupado", texto: "Ocupado" },
    { valor: "no-molestar", texto: "No molestar" },
];

// Pantalla "Mi perfil" (migración de perfil.html + Perfil.js).
export default function PerfilPage({ alVolver }) {
    // Campos del formulario
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");
    const [estado, setEstado] = useState("disponible");
    const [fotoUrl, setFotoUrl] = useState("");

    // Estado de la pantalla
    const [cargado, setCargado] = useState(false);
    const [guardando, setGuardando] = useState(false);
    const [procesandoFoto, setProcesandoFoto] = useState(false);
    const [aviso, setAviso] = useState(null); // { texto, error }
    const [validado, setValidado] = useState(false);

    // Valores que no se dibujan: se guardan en "refs" (no provocan un nuevo render).
    const editados = useRef(new Set()); // campos que el usuario ya tocó
    const huboGuardado = useRef(false); // ya guardó en esta visita
    const numeroFoto = useRef(0); // identifica la última foto elegida

    // Rellena el formulario. Con "respetar" no pisa los campos que el usuario ya editó
    // (por si el servidor tarda en responder y la persona ya empezó a escribir).
    const pintarFormulario = useCallback((perfil, respetar) => {
        const libre = (campo) => !respetar || !editados.current.has(campo);
        if (libre("nombre")) setNombre(perfil.nombre);
        if (libre("descripcion")) setDescripcion(perfil.descripcion);
        if (libre("estado")) setEstado(perfil.estado);
        if (libre("foto")) setFotoUrl(perfil.fotoUrl);
    }, []);

    // Al abrir la pantalla: carga el perfil.
    useEffect(() => {
        let cancelado = false;

        cargarPerfil()
            .then((perfil) => {
                if (cancelado || huboGuardado.current) return;
                pintarFormulario(perfil, true);
            })
            .catch(() => {
                if (!cancelado) setAviso({ texto: "No se pudo cargar el perfil.", error: true });
            })
            .finally(() => {
                if (!cancelado) setCargado(true);
            });

        return () => {
            cancelado = true;
        };
    }, [pintarFormulario]);

    function registrarEdicion(campo) {
        editados.current.add(campo);
        setAviso(null);
    }

    async function manejarFoto(evento) {
        const input = evento.target;
        const archivo = input.files && input.files[0];
        if (!archivo) return;

        setAviso(null);
        const miNumero = ++numeroFoto.current;

        try {
            const problema = validarArchivoImagen(archivo);
            if (problema) {
                setAviso({ texto: problema, error: true });
                return;
            }

            setProcesandoFoto(true);
            const foto = await reducirImagen(archivo);

            // Si llegó una foto más nueva mientras esta se procesaba, esta se descarta.
            if (miNumero !== numeroFoto.current) return;

            setFotoUrl(foto);
            registrarEdicion("foto");
        } catch (err) {
            if (miNumero === numeroFoto.current) {
                setAviso({ texto: err?.message || "No se pudo leer la imagen.", error: true });
            }
        } finally {
            if (miNumero === numeroFoto.current) setProcesandoFoto(false);
            input.value = ""; // permite volver a elegir el mismo archivo
        }
    }

    async function manejarEnvio(evento) {
        evento.preventDefault();
        if (guardando || procesandoFoto || !cargado) return;

        setAviso(null);
        setValidado(true);
        if (!evento.currentTarget.checkValidity()) return;

        setGuardando(true);
        try {
            const perfil = await guardarPerfil({ nombre, descripcion, estado, fotoUrl });
            huboGuardado.current = true;
            editados.current.clear();
            pintarFormulario(perfil, false);
            setAviso({ texto: "Cambios guardados", error: false });
        } catch (err) {
            setAviso({ texto: err?.message || "No se pudo guardar el perfil.", error: true });
        } finally {
            setGuardando(false);
        }
    }

    const estiloAvatar = fotoUrl
        ? {
              backgroundImage: `url("${resolverFoto(fotoUrl).replace(/["\\\n\r]/g, encodeURIComponent)}")`,
              backgroundSize: "cover",
              backgroundPosition: "center",
          }
        : undefined;

    return (
        <>
            <FondoMagico />

            <div className="chat border-start border-end d-flex flex-column mx-auto">
                <header className="app-header vidrio position-relative z-2 shadow-sm bg-body-tertiary bg-opacity-75 border-bottom d-flex align-items-center gap-3 p-3">
                    <button
                        type="button"
                        className="btn btn-dark btn-sm"
                        aria-label="Volver a los contactos"
                        onClick={alVolver}
                    >
                        &larr;
                    </button>
                    <h1 className="app-titulo fs-4 fw-bold mb-0">Mi perfil</h1>
                </header>

                <main className="flex-grow-1 overflow-auto px-3 py-4">
                    <div className="row justify-content-center mx-0">
                        <div className="col-12 col-sm-10 col-md-8">
                            <form
                                className={validado ? "was-validated" : ""}
                                onSubmit={manejarEnvio}
                                noValidate
                            >
                                {/* FOTO */}
                                <div className="text-center mb-4">
                                    <div className="position-relative d-inline-block">
                                        <div
                                            className="avatar-perfil rounded-circle d-flex align-items-center justify-content-center bg-body-secondary text-body-secondary"
                                            role="img"
                                            aria-label="Tu foto de perfil"
                                            style={estiloAvatar}
                                        >
                                            {!fotoUrl && (
                                                <svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
                                                    <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3Zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z" />
                                                </svg>
                                            )}
                                        </div>
                                        <label
                                            htmlFor="perfil-foto"
                                            className="btn btn-acento btn-icono rounded-circle position-absolute bottom-0 end-0 p-0 d-flex align-items-center justify-content-center"
                                            title="Cambiar foto"
                                        >
                                            <span aria-hidden="true">📷</span>
                                            <span className="visually-hidden">Cambiar foto</span>
                                        </label>
                                        <input
                                            id="perfil-foto"
                                            name="foto"
                                            type="file"
                                            accept="image/*"
                                            className="visually-hidden"
                                            onChange={manejarFoto}
                                        />
                                    </div>
                                </div>

                                {/* NOMBRE */}
                                <div className="mb-3">
                                    <label htmlFor="perfil-nombre" className="form-label small fw-semibold text-body-secondary">
                                        Nombre
                                    </label>
                                    <input
                                        id="perfil-nombre"
                                        name="nombre"
                                        type="text"
                                        className="form-control"
                                        maxLength={MAX_NOMBRE}
                                        autoComplete="off"
                                        value={nombre}
                                        onChange={(e) => {
                                            setNombre(e.target.value);
                                            registrarEdicion("nombre");
                                        }}
                                        required
                                    />
                                    <div className="invalid-feedback">Escribí un nombre.</div>
                                </div>

                                {/* DESCRIPCIÓN */}
                                <div className="mb-3">
                                    <label htmlFor="perfil-descripcion" className="form-label small fw-semibold text-body-secondary">
                                        Descripción
                                    </label>
                                    <textarea
                                        id="perfil-descripcion"
                                        name="descripcion"
                                        className="form-control"
                                        rows={3}
                                        maxLength={MAX_DESCRIPCION}
                                        value={descripcion}
                                        onChange={(e) => {
                                            setDescripcion(e.target.value);
                                            registrarEdicion("descripcion");
                                        }}
                                    ></textarea>
                                    <div className="form-text">Máximo {MAX_DESCRIPCION} caracteres.</div>
                                </div>

                                {/* ESTADO */}
                                <fieldset className="mb-4">
                                    <legend className="form-label small fw-semibold text-body-secondary float-none">
                                        Estado
                                    </legend>
                                    <div className="d-flex flex-wrap gap-2">
                                        {OPCIONES_ESTADO.map((opcion) => (
                                            <span key={opcion.valor} className="d-contents">
                                                <input
                                                    type="radio"
                                                    className="btn-check"
                                                    name="estado"
                                                    id={`estado-${opcion.valor}`}
                                                    value={opcion.valor}
                                                    autoComplete="off"
                                                    checked={estadoARadio(estado) === opcion.valor}
                                                    onChange={(e) => {
                                                        setEstado(radioAEstado(e.target.value));
                                                        registrarEdicion("estado");
                                                    }}
                                                />
                                                <label
                                                    className="btn btn-outline-secondary btn-estado"
                                                    htmlFor={`estado-${opcion.valor}`}
                                                    data-estado={opcion.valor}
                                                >
                                                    <span className="estado-punto d-inline-block align-middle rounded-circle me-2"></span>
                                                    {opcion.texto}
                                                </label>
                                            </span>
                                        ))}
                                    </div>
                                </fieldset>

                                <button
                                    type="submit"
                                    className="btn btn-acento w-100"
                                    disabled={!cargado || procesandoFoto || guardando}
                                >
                                    Guardar cambios
                                </button>

                                {aviso && (
                                    <p
                                        className={`${aviso.error ? "text-danger" : "text-success"} small text-center mt-2 mb-0`}
                                        role="status"
                                    >
                                        {aviso.texto}
                                    </p>
                                )}
                            </form>
                        </div>
                    </div>
                </main>
            </div>
        </>
    );
}
