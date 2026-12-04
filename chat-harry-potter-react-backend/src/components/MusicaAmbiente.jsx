import { useEffect } from "react";

const VOLUMEN = 0.15;
const EVENTOS_INTERACCION = ["pointerdown", "keydown"];

// Música de fondo (migración de musica.js). No dibuja nada: solo maneja el audio.
//
// Los navegadores bloquean el audio automático hasta que el usuario toca la
// página, así que si el primer intento falla se vuelve a intentar con el
// primer clic o tecla.
//
// En el original había que guardar la posición de la canción en sessionStorage
// porque cada página nueva reiniciaba el audio. Ahora la app es una sola
// página, el componente no se destruye al navegar y la música sigue sonando.
export default function MusicaAmbiente() {
    useEffect(() => {
        const audio = new Audio(`${import.meta.env.BASE_URL}melodia/ambiente.mp3`);
        audio.loop = true;
        audio.volume = VOLUMEN;
        audio.preload = "auto";

        let intentando = false;

        function quitarEscuchas() {
            EVENTOS_INTERACCION.forEach((evento) => {
                document.removeEventListener(evento, intentarReproducir, true);
            });
        }

        function intentarReproducir() {
            if (!audio.paused || intentando) return;
            intentando = true;

            audio
                .play()
                .then(quitarEscuchas)
                .catch((error) => {
                    if (error.name !== "NotAllowedError" && error.name !== "AbortError") {
                        console.warn("No se pudo iniciar la música:", error);
                    }
                })
                .finally(() => {
                    intentando = false;
                });
        }

        EVENTOS_INTERACCION.forEach((evento) => {
            document.addEventListener(evento, intentarReproducir, {
                passive: true,
                capture: true,
            });
        });

        audio.addEventListener("error", () => {
            console.warn("No se pudo cargar la música de fondo.");
            quitarEscuchas();
        });

        intentarReproducir();

        // Limpieza: al salir de la app se frena el audio y se quitan los eventos.
        return () => {
            quitarEscuchas();
            audio.pause();
        };
    }, []);

    return null;
}
