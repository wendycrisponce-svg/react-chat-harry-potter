# Hogwarts Chat (React)

Chat con personajes de Harry Potter. Es la migración a **React + Vite** del
proyecto del Ejercicio 3 (HTML, CSS y JavaScript). La funcionalidad es la misma:

- Inicio de sesión
- Lista de contactos con buscador, último mensaje y mensajes sin leer
- Conversación con respuestas del personaje ("escribiendo...")
- Reacciones con emojis y eliminación de mensajes
- Perfil de usuario (nombre, descripción, estado y foto)
- Panel de contactos con ancho ajustable y música de fondo

## Cómo ejecutarlo

Requiere [Node.js](https://nodejs.org) 20 o superior.

```bash
npm install      # descarga las dependencias de package.json
npm run dev      # levanta el servidor de desarrollo (http://localhost:5173)
```

Otros comandos:

```bash
npm run build    # genera la versión de producción en /dist
npm run preview  # prueba esa versión localmente
npm run lint     # revisa el código con ESLint
```

### Usuario de prueba

| Usuario  | Contraseña |
| -------- | ---------- |
| `paloma` | `hogwarts` |

(También se muestra en la pantalla de login de la versión demo. Se cambia en `src/services/mockData.js`.)

## Con backend o sin backend

La app no tiene backend propio en esta versión: la publicada en Netlify (plan
gratis, solo archivos estáticos) usa un **servidor simulado** que corre dentro del
navegador y guarda los datos en `localStorage`.

- **Sin configurar nada** → modo demo (`src/services/mockServer.js`).
- **Con el backend original** → copiá `.env.example` como `.env`, descomentá
  `VITE_API_URL` y poné la dirección del servidor. Reiniciá `npm run dev`.

Los componentes llaman siempre a `solicitarAPI(...)` (`src/services/api.js`) y no
saben cuál de los dos está respondiendo.

> En la demo, cada navegador tiene sus propios datos: los mensajes, el perfil y
> las reacciones se guardan solo en ese navegador. Borrar los datos del sitio
> reinicia la demo.

## Estructura

```
src/
├── main.jsx            punto de entrada: monta <App> dentro de <AuthProvider>
├── App.jsx             muestra el login o la app según la sesión
├── config.js           elige entre backend real y modo demo
├── pages/              una por pantalla: LoginPage, ChatPage, PerfilPage
├── components/         piezas reutilizables de la interfaz
├── hooks/              lógica reutilizable (datos, divisor, sesión)
├── context/            sesión compartida con toda la app
├── services/           comunicación con el backend (real o simulado) y sesión
├── utils/              funciones de formato y manejo de imágenes
└── styles/styles.css   estilos propios (los mismos del proyecto original)
public/                 imágenes, música y favicon
```

Más detalle de la migración (qué archivo original pasó a cuál, qué conceptos de
React se usaron y qué decisiones se tomaron) en [`MIGRACION.md`](./MIGRACION.md).

## Publicación en Netlify

1. Subir el proyecto a GitHub (repositorio público o con acceso para la cátedra).
2. En Netlify: **Add new site → Import an existing project** y elegir el repositorio.
3. Configuración de build (ya está en `netlify.toml`):
   - Build command: `npm run build`
   - Publish directory: `dist`
4. Cada `git push` a la rama principal vuelve a publicar el sitio.

No hace falta configurar redirecciones: la app es de una sola página y cambia de
pantalla con estado de React, sin rutas en la URL.
