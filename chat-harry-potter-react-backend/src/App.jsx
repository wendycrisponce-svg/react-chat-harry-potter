import { useState } from "react";
import MusicaAmbiente from "./components/MusicaAmbiente";
import { useAuth } from "./hooks/useAuth";
import ChatPage from "./pages/ChatPage";
import LoginPage from "./pages/LoginPage";
import PerfilPage from "./pages/PerfilPage";

// Pantallas que solo ve quien tiene la sesión iniciada.
// "pagina" es un estado: cambiarlo reemplaza una pantalla por otra sin recargar.
// Como este componente se destruye al cerrar sesión, al volver a entrar
// siempre arranca en el chat.
function AreaPrivada() {
    const [pagina, setPagina] = useState("chat");

    return (
        <>
            <MusicaAmbiente />
            {pagina === "perfil" ? (
                <PerfilPage alVolver={() => setPagina("chat")} />
            ) : (
                <ChatPage alIrAPerfil={() => setPagina("perfil")} />
            )}
        </>
    );
}

// Componente raíz: según el estado de la sesión muestra el login o la app.
export default function App() {
    const { autenticado } = useAuth();
    return autenticado ? <AreaPrivada /> : <LoginPage />;
}
