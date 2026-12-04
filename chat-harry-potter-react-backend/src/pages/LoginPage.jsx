import { useState } from "react";
import FondoMagico from "../components/FondoMagico";
import { USAR_MOCK } from "../config";
import { useAuth } from "../hooks/useAuth";
import { USUARIO_DEMO } from "../services/mockData";

// Pantalla de inicio de sesión (migración de login.html + login.js).
export default function LoginPage() {
    const { iniciarSesion } = useAuth();

    // Cada campo del formulario es un estado (inputs "controlados").
    const [usuario, setUsuario] = useState("");
    const [clave, setClave] = useState("");
    const [error, setError] = useState("");
    const [enviando, setEnviando] = useState(false);
    // Cuando es true Bootstrap muestra los mensajes "Ingresá tu usuario/contraseña".
    const [validado, setValidado] = useState(false);

    async function manejarEnvio(evento) {
        evento.preventDefault();
        setError("");
        setValidado(true);

        // checkValidity() es false si falta algún campo "required".
        if (!evento.currentTarget.checkValidity()) return;

        setEnviando(true);
        try {
            await iniciarSesion(usuario.trim(), clave);
            // Si sale bien, AuthProvider cambia "autenticado" y App muestra el chat.
        } catch (err) {
            setError(err.message);
            setEnviando(false);
        }
    }

    return (
        <>
            <FondoMagico />

            <main className="container min-vh-100 d-flex align-items-center justify-content-center py-4">
                <div className="row justify-content-center w-100 mx-0">
                    <div className="col-12 col-sm-9 col-md-6 col-lg-5 col-xl-4">
                        <div className="card vidrio aparecer rounded-4 shadow-lg bg-body-tertiary bg-opacity-75 border-warning border-opacity-25">
                            <div className="card-body p-4 p-sm-5">
                                <h1 className="app-titulo fs-2 fw-bold text-center mb-1">
                                    Hogwarts Chat
                                </h1>
                                <p className="text-body-secondary text-center mb-4">
                                    Iniciá sesión para empezar a chatear
                                </p>

                                <form
                                    className={validado ? "was-validated" : ""}
                                    onSubmit={manejarEnvio}
                                    noValidate
                                >
                                    <div className="form-floating mb-3">
                                        <input
                                            id="login-usuario"
                                            name="usuario"
                                            type="text"
                                            className="form-control"
                                            placeholder="Usuario"
                                            autoComplete="username"
                                            value={usuario}
                                            onChange={(e) => setUsuario(e.target.value)}
                                            required
                                        />
                                        <label htmlFor="login-usuario">Usuario</label>
                                        <div className="invalid-feedback">Ingresá tu usuario.</div>
                                    </div>

                                    <div className="form-floating mb-3">
                                        <input
                                            id="login-clave"
                                            name="clave"
                                            type="password"
                                            className="form-control"
                                            placeholder="Contraseña"
                                            autoComplete="current-password"
                                            value={clave}
                                            onChange={(e) => setClave(e.target.value)}
                                            required
                                        />
                                        <label htmlFor="login-clave">Contraseña</label>
                                        <div className="invalid-feedback">Ingresá tu contraseña.</div>
                                    </div>

                                    {error && (
                                        <div className="alert alert-danger py-2 small" role="alert">
                                            {error}
                                        </div>
                                    )}

                                    <button
                                        type="submit"
                                        className="btn btn-acento btn-lg w-100"
                                        disabled={enviando}
                                    >
                                        Entrar
                                    </button>
                                </form>

                                {USAR_MOCK && (
                                    <p className="text-body-secondary small text-center mt-3 mb-0">
                                        Versión demo · usuario <strong>{USUARIO_DEMO.usuario}</strong>{" "}
                                        · contraseña <strong>{USUARIO_DEMO.clave}</strong>
                                    </p>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </>
    );
}
