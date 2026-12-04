// Configuración central de la API.
// Por defecto React se conecta al backend Express local.
// VITE_API_URL permite cambiar la dirección cuando el backend se publique.
// El servidor simulado solo se utiliza si se activa explícitamente VITE_USAR_MOCK=true.
export const API_URL = String(
    import.meta.env.VITE_API_URL ?? "http://localhost:3000",
)
    .trim()
    .replace(/\/+$/, "");

export const USAR_MOCK = import.meta.env.VITE_USAR_MOCK === "true";
