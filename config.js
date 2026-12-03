// config.js
// ÚNICO lugar donde se define a qué backend se conecta la app.
//
// En Vite las variables de entorno se leen con import.meta.env y solo se
// exponen las que empiezan con VITE_ (ver .env.example).
//
// - Si VITE_API_URL está definida (ej. http://localhost:3000), la app usa el
//   backend real de siempre.
// - Si NO está definida (caso de la versión publicada en Netlify, que no
//   tiene backend), la app usa el "servidor simulado" de services/mockServer.js.
export const API_URL = String(import.meta.env.VITE_API_URL ?? "")
    .trim()
    .replace(/\/+$/, "");

export const USAR_MOCK = API_URL === "";
