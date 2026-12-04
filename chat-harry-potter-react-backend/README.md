# Hogwarts Chat — React + Backend

Aplicación de chat de fandom Harry Potter migrada a React. El frontend utiliza Vite y se comunica con el backend original desarrollado con Node.js, Express y Mongoose. Los datos se almacenan en MongoDB.

## Requisitos

- Node.js **20.19 o superior**, o **22.12 o superior**.
- npm.
- MongoDB local o una base de datos MongoDB Atlas.

## Estructura principal

```text
chat-harry-potter-react/
├── backend/                 # API Express + MongoDB
│   ├── bot/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── public/                  # Imágenes y música servidas por Vite
├── src/                     # Aplicación React
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   └── utils/
├── .env.example
├── package.json
└── vite.config.js
```

El `package.json` de la raíz pertenece al frontend React. El backend tiene su propio `package.json` con `type: commonjs`, porque el servidor original utiliza `require()` y `module.exports`. Esta separación evita que el `type: module` de Vite cambie la interpretación de los archivos del backend.

## Instalación

Desde la carpeta raíz del proyecto:

```bash
npm install
npm install --prefix backend
```

## Configuración de variables de entorno

### 1. Frontend

Copiar `.env.example` como `.env` en la raíz. Para desarrollo local, dejar:

```env
VITE_API_URL=http://localhost:3000
VITE_USAR_MOCK=false
```

`VITE_USAR_MOCK=false` hace que React utilice el backend real. El modo simulado queda disponible únicamente como opción explícita de prueba.

### 2. Backend

Copiar `backend/.env.example` como `backend/.env` y configurar la conexión a MongoDB:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/chat_hp
BOT_DEMORA_MS=1500
```

Si se utiliza MongoDB Atlas, reemplazar `MONGO_URI` por la cadena de conexión del cluster. No compartir ni subir archivos `.env` al repositorio.

## Inicializar los contactos

Con MongoDB disponible y las variables configuradas, ejecutar desde la raíz:

```bash
npm run seed
```

**Atención:** el script `backend/scripts/seedContactos.js` elimina los documentos existentes de la colección de contactos antes de insertar los ocho personajes iniciales. Ejecutarlo solo cuando se quiera reinicializar esa colección.

## Ejecutar la aplicación

Se necesitan dos terminales abiertas.

**Terminal 1 — Backend:**

```bash
npm run backend
```

El servidor debe informar que se conectó a MongoDB y que escucha en `http://localhost:3000`.

**Terminal 2 — Frontend:**

```bash
npm run dev
```

Abrir en el navegador la dirección local que informa Vite (normalmente `http://localhost:5173`).

## Inicio de sesión de prueba

- Usuario: `admin`
- Contraseña: `hogwarts123`

Estas credenciales están definidas en `backend/controllers/authController.js` en la versión de trabajo del TP.

## Comprobaciones

Desde la raíz:

```bash
npm run lint
npm run build
```

Para probar la API con el servidor encendido, se puede abrir `http://localhost:3000/api/contactos`. La respuesta debe ser un arreglo JSON con los personajes cargados en MongoDB.

## Notas de integración

- React consume los endpoints mediante `src/services/api.js`.
- La URL de la API se configura en `src/config.js` mediante `VITE_API_URL`.
- El frontend conserva la separación entre componentes, hooks, contexto, servicios y utilidades.
- Se conservó el backend Express/Mongoose original y sus rutas, controladores, modelos y respuestas automáticas.
- Las imágenes se sirven desde `public/` en el frontend. `src/utils/formato.js` reconoce también las rutas antiguas de imágenes guardadas en MongoDB.
- El endpoint de login del backend original devuelve un token de demostración. El backend del TP no implementa todavía middleware de autorización para proteger las rutas; no debe considerarse un sistema de autenticación listo para producción.
