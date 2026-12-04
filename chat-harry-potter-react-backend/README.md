# ⚡ Chat Mágico - Fandom Harry Potter

### Fundación Media Pila

**Migración a React del proyecto original:** [Chat Harry Potter](https://github.com/wendycrisponce-svg/chat-harry-potter)

Trabajo práctico grupal de desarrollo web full-stack. Consiste en una aplicación de chat interactiva con personajes del universo de Harry Potter, respuestas automáticas por palabras clave, estados de los mensajes y perfil de usuario editable.

## 🧙‍♂️ Temática elegida

**Personajes de Fandom (Harry Potter):**

Los contactos son personajes icónicos de la saga, como Harry, Hermione, Snape y Dumbledore, entre otros. Cada uno cuenta con su propio repertorio de respuestas automáticas y palabras clave que permiten generar interacciones durante las conversaciones.

## Tecnologías utilizadas

**Frontend**
- React.
- Vite.
- JavaScript.
- HTML y CSS.
- Fetch API.

**Backend**
- Node.js.
- Express.
- Mongoose.
- MongoDB.

## Funcionalidades principales

- Inicio de sesión.
- Lista de contactos con personajes de Harry Potter.
- Conversaciones individuales.
- Envío y recepción de mensajes.
- Respuestas automáticas de los personajes.
- Estados de los mensajes (enviado, entregado y leído).
- Reacciones con emojis.
- Eliminación de mensajes.
- Indicador de escritura.
- Perfil de usuario editable.
- Estados de disponibilidad.

## Estructura del proyecto

La aplicación está organizada en dos partes principales: frontend y backend. Cada una cuenta con sus propios archivos de configuración y dependencias.

```text
chat-harry-potter-react/
│
├── backend/
│   ├── bot/
│   ├── controllers/
│   ├── models/
│   ├── routes/
│   ├── scripts/
│   ├── server.js
│   ├── package.json
│   └── .env.example
│
├── public/
│   └── imágenes y recursos estáticos
│
├── src/
│   ├── components/
│   ├── context/
│   ├── hooks/
│   ├── pages/
│   ├── services/
│   ├── styles/
│   ├── utils/
│   └── config.js
│
├── .env.example
├── package.json
└── vite.config.js
```

### Organización del código

**Frontend:**

- **components:** contiene los componentes reutilizables que forman las distintas partes de la interfaz.
- **pages:** contiene las pantallas principales de la aplicación.
- **context:** permite compartir información global, como los datos relacionados con la autenticación.
- **hooks:** reúne lógica y estados reutilizables.
- **services:** contiene las funciones encargadas de comunicarse con el backend y realizar solicitudes HTTP.
- **styles:** reúne los estilos de la aplicación.
- **utils:** contiene funciones auxiliares.
- **config.js:** establece la configuración de la dirección de la API.

**Backend:**

- **routes:** define las rutas de la API.
- **controllers:** contiene la lógica que procesa las solicitudes.
- **models:** define los modelos utilizados para trabajar con MongoDB.
- **bot:** contiene la lógica de las respuestas automáticas de los personajes.
- **scripts:** reúne los scripts auxiliares, incluido el de inicialización de contactos.

El frontend y el backend tienen archivos `package.json` independientes. El frontend utiliza módulos ES, mientras que el backend conserva el sistema CommonJS del código original, que utiliza `require()` y `module.exports`.

## Requisitos previos

Para ejecutar el proyecto se necesita:

- Node.js 20.19 o superior, o 22.12 o superior.
- npm.
- MongoDB instalado localmente o una cuenta de MongoDB Atlas.
- Visual Studio Code u otro editor de código.
- Un navegador web.

## Instalación

Primero, descargar o clonar el repositorio y abrir la carpeta del proyecto en Visual Studio Code.

Desde la terminal, ubicarse en la carpeta raíz del proyecto y ejecutar:

```bash
npm install
```

Este comando instala las dependencias necesarias para el frontend, definidas en su `package.json`.

Después, instalar las dependencias del backend:

```bash
npm install --prefix backend
```

De esta manera, cada parte del proyecto cuenta con sus propias dependencias.

## Configuración de variables de entorno

Para que el frontend pueda comunicarse con el backend y este pueda conectarse a MongoDB, es necesario configurar las variables de entorno.

### 1. Frontend

Crear un archivo `.env` en la raíz del proyecto, tomando como referencia `.env.example`.

Configurar las siguientes variables para desarrollo local:

```env
VITE_API_URL=http://localhost:3000
VITE_USAR_MOCK=false
```

- `VITE_API_URL`: indica la dirección donde se encuentra funcionando el backend.
- `VITE_USAR_MOCK`: permite seleccionar el modo de datos simulados. Con `false`, se utiliza el backend real.

### 2. Backend

Crear un archivo `backend/.env` tomando como referencia `backend/.env.example`.

Configurar:

```env
PORT=3000
MONGO_URI=mongodb://127.0.0.1:27017/chat_hp
BOT_DEMORA_MS=1500
```

- `PORT`: indica el puerto donde se ejecuta el servidor.
- `MONGO_URI`: contiene la dirección de conexión a MongoDB.
- `BOT_DEMORA_MS`: establece la demora de las respuestas automáticas de los personajes.

Si se utiliza MongoDB Atlas, reemplazar el valor de `MONGO_URI` por la cadena de conexión correspondiente.

**Importante:** los archivos `.env` contienen información de configuración y no deben compartirse ni subirse al repositorio. Se deben utilizar los archivos `.env.example` como referencia, sin incluir credenciales reales.

## Inicialización de los contactos

Con MongoDB funcionando y las variables de entorno configuradas, ejecutar desde la carpeta raíz:

```bash
npm run seed
```

Este comando carga los ocho personajes iniciales en la base de datos.

**Atención:** el script de inicialización elimina los documentos existentes de la colección de contactos antes de insertar los personajes. Ejecutarlo únicamente cuando se necesite inicializar o reinicializar esa colección.

## Ejecución del proyecto

Para utilizar la aplicación en desarrollo se necesitan dos terminales abiertas.

### Terminal 1: Backend

Desde la carpeta raíz, ejecutar:

```bash
npm run backend
```

El servidor debe conectarse correctamente a MongoDB y quedar escuchando en:

```text
http://localhost:3000
```

También existe el siguiente comando para iniciar el backend en modo producción:

```bash
npm run backend:start
```

### Terminal 2: Frontend

Desde la carpeta raíz, ejecutar:

```bash
npm run dev
```

Vite iniciará el servidor de desarrollo. Abrir en el navegador la dirección que indique la terminal, normalmente:

```text
http://localhost:5173
```

**Importante:** para utilizar todas las funcionalidades que dependen de la API, el frontend y el backend deben permanecer funcionando y correctamente conectados. MongoDB también debe estar disponible.

## Inicio de sesión de prueba

Para probar la aplicación se dispone de las siguientes credenciales de demostración:

- **Usuario:** `admin`
- **Contraseña:** `hogwarts123`

Estas credenciales corresponden a la versión de trabajo del proyecto.

## Comprobaciones

Desde la carpeta raíz se pueden ejecutar los siguientes comandos:

**Revisar el código:**

```bash
npm run lint
```

Permite detectar posibles problemas en el código mediante ESLint.

**Generar la versión de producción:**

```bash
npm run build
```

Genera los archivos optimizados del frontend dentro de la carpeta `dist/`.

**Visualizar la versión de producción:**

```bash
npm run preview
```

Permite comprobar localmente la versión generada por la compilación.

También se puede comprobar la respuesta del backend ingresando en el navegador:

```text
http://localhost:3000/api/contactos
```

Si la conexión funciona y los contactos fueron cargados, se debería obtener una respuesta en formato JSON con los personajes.

## Comunicación entre frontend y backend

React utiliza `fetch` para realizar las solicitudes HTTP a través de los servicios ubicados en `src/services/`.

La dirección del backend se configura mediante la variable de entorno `VITE_API_URL`, cuyo valor se obtiene desde `src/config.js`.

Se conserva el backend original con sus rutas, controladores, modelos y respuestas automáticas, evitando reconstruir funcionalidades que ya estaban desarrolladas.

Las imágenes se sirven desde la carpeta `public/` del frontend. También se adaptó la resolución de rutas antiguas almacenadas en MongoDB para que puedan encontrar los recursos correspondientes en la nueva estructura.

## Publicación

El frontend está preparado para generar una versión de producción mediante Vite y publicarse en Netlify.

Para que la aplicación publicada pueda funcionar con datos reales, también es necesario que el backend esté desplegado y tenga acceso a una base de datos MongoDB.

En la configuración de entorno de Netlify, la variable `VITE_API_URL` debe contener la dirección pública del backend. No debe utilizarse `localhost` para una aplicación publicada, porque esa dirección haría referencia al dispositivo de cada visitante.

El backend se aloja de manera independiente del frontend.

## Consideraciones

- El frontend y el backend se ejecutan de manera independiente.
- El modo mock está disponible como alternativa de prueba.
- El backend utiliza MongoDB para almacenar los datos.
- El sistema de autenticación de esta versión es de demostración. El backend devuelve un token, pero todavía no cuenta con middleware de autorización para proteger las rutas.
- Por ese motivo, no debe considerarse un sistema de autenticación preparado para producción.