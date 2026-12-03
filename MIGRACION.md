# Guía de la migración a React

Este documento explica **qué se cambió y por qué**, para poder defender el
trabajo. No reemplaza el informe de la consigna: ese hay que escribirlo con
palabras propias, y acá hay material para hacerlo.

## 1. De dónde viene cada pieza

| Proyecto original (`ChatApp/`) | Ahora en React | Qué cambió |
| --- | --- | --- |
| `login.html` + `login.js` | `pages/LoginPage.jsx` | El formulario guarda cada campo en un estado y React redibuja el error. |
| `index.html` + `index.js` + `split-chat.js` | `pages/ChatPage.jsx`, `components/ListaContactos.jsx`, `ContactoItem.jsx`, `hooks/useContactos.js` | Dos páginas que se mostraban juntas pasan a ser **una** con el estado `contactoId`. |
| `conversacion.html` + `conversacion.js` | `components/ConversacionActiva.jsx`, `EncabezadoChat.jsx`, `ListaMensajes.jsx`, `FormularioMensaje.jsx`, `hooks/useMensajes.js` | Se dividió la pantalla según responsabilidades. |
| `<template>` de mensajes + `acciones-mensaje.js` | `components/Mensaje.jsx` | Un solo componente reemplaza a las dos plantillas (usuario / personaje). |
| `perfil.html` + `Perfil.js` | `pages/PerfilPage.jsx`, `utils/imagen.js` | El formulario se controla con estados. El recorte de foto (canvas) se separó. |
| `Sesion.js` | `services/sesion.js`, `context/AuthProvider.jsx`, `hooks/useAuth.js` | El objeto global `window.Sesion` pasa a ser un contexto de React. |
| `api.js` + `config.js` | `services/api.js`, `config.js` | Mismo `solicitarAPI`; la URL ahora sale de una variable de entorno. |
| `utils.js` | `utils/formato.js` | Funciones puras, con `import`/`export`. |
| `redimensionar-panel.js` | `hooks/useAnchoSidebar.js` | Eventos de puntero declarados en el JSX. |
| `musica.js` | `components/MusicaAmbiente.jsx` | Mucho más corto (ver sección 4). |
| `css/styles.css` | `styles/styles.css` | **Sin cambios.** |
| (no existía) | `services/mockServer.js`, `mockData.js` | Servidor simulado para publicar sin backend. |

## 2. Conceptos de React usados y dónde verlos

| Concepto | Para qué sirve | Dónde verlo |
| --- | --- | --- |
| **Componente** | Función que devuelve parte de la interfaz y se puede reutilizar | `components/*.jsx` |
| **JSX** | HTML escrito dentro de JavaScript (`className`, `{}` para valores) | cualquier `.jsx` |
| **Props** | Datos que un componente padre le pasa a su hijo | `ContactoItem` recibe `contacto`, `activo`, `alSeleccionar` |
| **Estado (`useState`)** | Datos que, al cambiar, hacen que React redibuje | `ChatPage` (`contactoId`, `busqueda`), `FormularioMensaje` (`texto`) |
| **Efecto (`useEffect`)** | Código que sincroniza React con algo de afuera (servidor, `<title>`, eventos del navegador) | `useMensajes`, `ConversacionActiva`, `MusicaAmbiente` |
| **Función de limpieza** | Deshace lo que hizo el efecto al desaparecer el componente | `MusicaAmbiente`, `useAnchoSidebar` |
| **Ref (`useRef`)** | Guarda un valor o un elemento del DOM **sin** provocar un redibujado | `ListaMensajes` (scroll), `PerfilPage` (`editados`) |
| **Contexto** | Compartir datos con toda la app sin pasarlos de padre en padre | `context/AuthProvider.jsx` + `hooks/useAuth.js` |
| **Hook personalizado** | Sacar lógica con estado a una función reutilizable | `hooks/` |
| **Renderizado condicional** | Mostrar u ocultar según el estado (`cond && <X/>`, `?:`) | `ChatPage`, `ListaContactos`, `Mensaje` |
| **Listas y `key`** | Dibujar un arreglo con `.map()`; `key` identifica cada elemento | `ListaContactos`, `ListaMensajes` |
| **Input controlado** | El valor del campo vive en un estado | `LoginPage`, `FormularioMensaje`, `PerfilPage` |
| **`key` para reiniciar** | Cambiar la `key` destruye el componente y lo crea limpio | `ChatPage` → `<ConversacionActiva key=...>` |

**La idea central de la migración:** en el original había que *decir cómo
modificar* el DOM (`createElement`, `textContent`, `classList`, `replaceWith`).
En React se *describe cómo se ve la pantalla para cada estado* y React se
encarga de actualizarla.

## 3. Decisiones que tomé yo (la IA) y que conviene que revises

Para la pregunta de la consigna *"¿Qué decisiones tomó la IA automáticamente y
cuáles decidieron cambiar ustedes?"*, estas son las principales:

1. **Sin React Router.** La consigna dice que no hacen falta librerías. Con tres
   pantallas alcanza un estado (`pagina`, `contactoId`). *Costo:* la URL no
   cambia, así que no hay enlaces directos a un chat ni funciona el botón "atrás"
   del navegador. *Alternativa:* React Router.
2. **Servidor simulado (`mockServer.js`)** en vez de backend, porque el plan
   gratis de Netlify solo sirve archivos estáticos. Es una decisión de
   arquitectura que conviene validar con la cátedra y justificar en el informe.
3. **Bootstrap por CDN**, como en el original. *Alternativa:* `npm install
   bootstrap` e importarlo, para no depender de internet.
4. **Una sola `ChatPage`** en lugar de dos páginas. Es lo que más cambia la estructura.
5. **Hooks personalizados** (`useContactos`, `useMensajes`) para que los
   componentes solo dibujen. Se podría haber dejado todo dentro de los componentes.
6. **Se mantuvieron `alert` y `confirm`** del original para los errores y para
   eliminar. Funcionan, pero se podrían reemplazar por avisos propios.
7. **Menú de usuario hecho con estado**, no con el JavaScript de Bootstrap.

## 4. Diferencias de comportamiento respecto al original

- **No hay `?id=` en la URL.** Consecuencia de la decisión 1.
- **La música ya no guarda su posición.** Antes, cada cambio de página reiniciaba
  el audio y había que restaurarlo; ahora el componente sigue vivo mientras se navega.
- **Usuario de prueba.** El original dejaba "a confirmar" la forma de la API de
  login; en la demo el usuario es `paloma` / `hogwarts`, editable en `mockData.js`.
- **Pantalla de login:** muestra esas credenciales solo en modo demo.
- **Mensajes leídos:** al llegar la respuesta del personaje con el chat abierto,
  se marca como leída (si no, el contador de no leídos subiría con el chat a la vista).
- **Dos errores del original que no se trasladaron:** `cargarConversacion()` se
  llamaba dos veces al final de `conversacion.js`, y los HTML cargaban `sesion.js`
  / `perfil.js` en minúscula cuando los archivos se llaman `Sesion.js` / `Perfil.js`
  (falla en servidores Linux).
- **Imágenes por defecto:** el original apuntaba a `img/default.png`, que no
  existe en el proyecto; se usa `img/harry.jpg`.

## 5. Cómo se verificó y qué no

Hecho:
- `eslint` sin errores ni advertencias.
- Todo el código se empaquetó sin errores de importación.
- 64 verificaciones automáticas en un navegador real (Chromium), con React en
  modo desarrollo y `StrictMode`: login (validación, error, éxito, sesión
  persistente, 401), lista (orden, contadores, buscador), conversación (envío,
  provisional, "escribiendo", respuesta, reacciones, eliminar, cambio de chat),
  perfil (carga, edición, error, foto, persistencia), divisor, menú, cierre de
  sesión y navegación en pantalla chica.

**No** se pudo hacer en mi entorno, así que falta que lo hagas vos:
- Correr `npm install` y `npm run build` con Vite (mi entorno no tiene acceso a
  internet y los `node_modules` del zip eran de Windows).
- **Revisar cómo se ve.** Bootstrap se carga desde internet y no estaba
  disponible, así que lo funcional está probado pero **no el aspecto visual**
  (colores por personaje, burbujas, responsive). El CSS es el mismo del original,
  pero compará pantalla por pantalla.
- Probar el sonido de la música.

## 6. Antes de entregar

1. `npm install` y `npm run dev` en tu compu; recorré todas las pantallas.
2. Compará con el original lado a lado.
3. Borrá la carpeta `ChatApp/` (o dejala como referencia y avisalo en el README).
4. Subí a GitHub, publicá en Netlify y probá el link en una ventana de incógnito.
5. Clonar el repo en otra carpeta, `npm install`, `npm run dev`.
6. **Leer el código y poder explicar al menos:** `useMensajes.js`,
   `ChatPage.jsx`, `AuthProvider.jsx` y `mockServer.js`. Si algo no se entiende,
   preguntá antes de entregar.
7. Escribir el informe con tus palabras. Mantené un registro de lo que le
   pediste a la IA y qué cambiaste a mano; esta guía puede servir de punto de partida.
