# Registro de migración: ChatApp a React

## Base de trabajo

La migración parte de dos proyectos:

1. El frontend migrado a React + Vite.
2. El proyecto original que contiene el backend Express + Mongoose y MongoDB.

## Decisiones de integración

- Se conserva React como frontend y el backend original dentro de `backend/`.
- El frontend y el backend tienen archivos `package.json` separados. El frontend utiliza módulos ES (`type: module`) y el backend CommonJS (`type: commonjs`) porque el código original utiliza `require()`.
- React utiliza `fetch` desde `src/services/api.js`; no se agregó Axios.
- La dirección del backend se configura con `VITE_API_URL`.
- El modo mock quedó como alternativa explícita (`VITE_USAR_MOCK=true`), pero la configuración recomendada utiliza el backend real (`false`).
- Se mantienen los datos de contactos, mensajes, perfil y respuestas de personajes en MongoDB mediante los modelos y controladores originales.
- Se adaptó la resolución de imágenes para que las rutas antiguas guardadas en MongoDB encuentren los recursos equivalentes dentro de `public/`.
- El script de seed se ajustó para que los nuevos contactos guarden rutas de imagen compatibles con la estructura pública de React.

## Responsabilidades por capa

- `src/components/`: elementos de interfaz reutilizables.
- `src/pages/`: pantallas principales de la aplicación.
- `src/hooks/`: lógica de interfaz y estado reutilizable.
- `src/context/`: estado global de autenticación.
- `src/services/`: solicitudes HTTP y persistencia de sesión.
- `src/utils/`: funciones auxiliares.
- `backend/routes/`: definición de endpoints.
- `backend/controllers/`: lógica de las solicitudes.
- `backend/models/`: esquemas de MongoDB.
- `backend/bot/`: respuestas automáticas de los personajes.

## Pendiente de validar en el entorno del grupo

- Instalar dependencias del frontend y backend.
- Configurar `VITE_API_URL` y `MONGO_URI`.
- Cargar los contactos iniciales si la base está vacía.
- Probar login, contactos, historial, envío de mensajes, respuesta automática, estados, reacciones, eliminación y edición del perfil.
- Ejecutar `npm run lint` y `npm run build`.
- Publicar el frontend y configurar `VITE_API_URL` con la URL pública del backend.
