# Informe - Migración a React

**Proyecto: Chat Mágico - Fandom Harry Potter**

## 1. ¿Qué fue lo primero que investigaron?

Antes de comenzar, primero analizamos el proyecto original para entender qué teníamos y cómo funcionaba. Para eso compartimos el ZIP del proyecto con una IA, de manera que pudiera revisar su estructura, sus archivos y la conexión con el backend.

La aplicación original estaba desarrollada con HTML, CSS y JavaScript, y tenía cuatro pantallas principales: inicio de sesión, lista de chats, conversación y Mi perfil.

Como ninguna de nosotras estaba familiarizada con React, también investigamos qué es, cómo funciona y en qué se diferencia de la forma en la que veníamos trabajando.

Aprendimos que React es una biblioteca de JavaScript que permite construir interfaces mediante componentes. Su principal aporte es organizar la interfaz en partes independientes y actualizar lo que se muestra cuando cambian los datos, sin tener que modificar manualmente cada elemento del DOM.

También investigamos por qué se considera una biblioteca y no un framework. Entendimos que React se concentra principalmente en la construcción de interfaces, mientras que otras decisiones, como la navegación o la comunicación con una API, pueden resolverse utilizando herramientas adicionales.

Además, investigamos qué es JSX, cómo se crean proyectos React utilizando Vite y cuál es la función de npm. Comprendimos que npm permite instalar y administrar las dependencias del proyecto, mientras que Vite facilita el entorno de desarrollo y la generación de la versión de producción.

Utilizamos la IA para que nos explicara los pasos necesarios para realizar la migración y nos propusiera un orden de trabajo. Queríamos entender qué había que cambiar, qué se podía conservar y cómo organizar el nuevo proyecto antes de comenzar a modificar el código.

También investigamos cómo realizar solicitudes al backend desde React mediante `fetch` y cómo publicar el frontend en Netlify.

## 2. ¿Qué decisiones tomaron para dividir la aplicación en componentes?

Al principio no sabíamos muy bien cómo dividir la aplicación. A medida que fuimos entendiendo React, vimos que convenía separar la interfaz en piezas más pequeñas, especialmente cuando una parte se repetía o tenía una función propia.

Por ejemplo, cada personaje de la lista de chats tiene su propia tarjeta, cada mensaje tiene su burbuja y cada botón de estado del perfil cumple una función determinada.

Decidimos que cada pantalla completa fuera una página que reúne distintos componentes. De esta manera, las páginas organizan las diferentes secciones de la aplicación y los componentes representan las partes que forman esas pantallas.

También separamos las solicitudes al backend en una carpeta de servicios, para evitar repetir esa lógica en cada pantalla.

Para compartir información entre diferentes partes de la aplicación utilizamos un contexto, y organizamos algunas lógicas reutilizables mediante hooks y funciones auxiliares.

Esta organización permite entender mejor el código, trabajar sobre partes específicas y realizar modificaciones sin tener que cambiar toda la aplicación.

## 3. ¿Qué componentes identificaron?

Identificamos componentes principales, que forman parte de las pantallas, y otros más pequeños que se pueden reutilizar.

**Páginas principales:**

- **Inicio de sesión:** formulario para ingresar el usuario y la contraseña, con sus respectivos avisos de error.
- **Lista de chats:** muestra las tarjetas de los personajes con su foto, estado, nombre, último mensaje, hora y cantidad de mensajes sin leer.
- **Conversación:** muestra el encabezado del contacto, los mensajes, sus horarios, estados de lectura, reacciones, opción de eliminar mensajes, indicador de escritura y formulario para enviar.
- **Mi perfil:** permite visualizar y editar la foto, el nombre, la descripción y el estado del usuario.

**Componentes reutilizables o más pequeños:**

- Botones.
- Tarjetas de contactos.
- Campos de entrada (inputs).
- Burbujas de mensajes.
- Fotos de perfil.
- Reacciones.
- Indicadores de estado.

Además, identificamos otras partes que no son componentes visuales, pero cumplen funciones importantes, como los servicios para comunicarse con el backend, los hooks y el contexto para compartir información entre componentes.

La división nos permitió evitar repetir estructuras y mantener separadas las responsabilidades de cada parte de la aplicación.

## 4. ¿Qué parte de la migración resultó más compleja?

Lo más difícil fue comprender que en React no se modifica la pantalla directamente como hacíamos antes con JavaScript, buscando elementos y cambiando sus textos o clases. En React se modifican los datos y la interfaz se actualiza a partir de esos cambios.

Esto nos resultó especialmente desafiante en dos partes.

En Mi perfil, porque no alcanza con mostrar el nombre, la descripción y el estado: también hay que permitir editarlos, seleccionar otro estado, guardar los cambios y reflejarlos en la aplicación.

En la conversación, porque los mensajes deben actualizarse cuando enviamos uno, cuando llega la respuesta automática del personaje y cuando cambian sus estados de lectura o reacciones.

También tuvimos que prestar atención a la comunicación con el backend, para entender cuándo solicitar los datos, cómo enviar información y cómo conservar el funcionamiento que ya tenía la aplicación original.

Otro desafío fue familiarizarnos con una tecnología nueva mientras realizábamos la migración. Fue un proceso que llevó varias horas, pero organizarnos y comenzar con tiempo nos permitió avanzar hasta completar la migración.

## 5. ¿Qué conceptos de React tuvieron que aprender para resolverla?

Estos son algunos de los conceptos que tuvimos que aprender durante el proceso, explicados como los entendimos:

- **Componentes:** son funciones que devuelven una parte de la interfaz y permiten dividir y reutilizar el código.
- **JSX:** es una forma de escribir estructuras parecidas a HTML dentro de JavaScript. Tiene algunas diferencias, por ejemplo, se utiliza `className` en lugar de `class`.
- **Props:** permiten pasar datos de un componente a otro. Por ejemplo, cada tarjeta de contacto recibe el nombre, la foto y el último mensaje del personaje.
- **useState:** permite guardar información que puede cambiar y actualizar la interfaz cuando ese valor cambia. Lo utilizamos para manejar datos como los mensajes y los campos editables del perfil.
- **useEffect:** permite ejecutar efectos secundarios, por ejemplo, solicitar información al backend cuando se abre una pantalla.
- **useContext:** permite compartir información entre distintos componentes sin tener que pasar las propiedades manualmente por todos los niveles intermedios.
- **Map y key:** utilizamos el método `map()` de JavaScript para recorrer listas de datos y generar componentes. A cada elemento le asignamos una `key` única para que React pueda identificarlo correctamente cuando se actualiza la lista.
- **Renderizado condicional:** permite mostrar diferentes elementos según una condición, por ejemplo, un mensaje de carga, un error o un aviso cuando todavía no hay mensajes.
- **Eventos y formularios:** permiten responder a las acciones del usuario, como hacer clic en un botón, escribir un mensaje o enviar un formulario.

También tuvimos que comprender cómo se comunica React con un backend mediante solicitudes HTTP. Para esto utilizamos `fetch`, que permite consultar información y enviar datos a través de la API.

En cuanto a las herramientas, aprendimos que npm administra las dependencias del proyecto. El comando `npm install` permite instalarlas a partir del `package.json`, mientras que `npm run dev` ejecuta el servidor de desarrollo configurado en los scripts del proyecto.

Por último, utilizamos Vite para trabajar durante el desarrollo y generar la compilación de producción mediante `npm run build`.

## 6. ¿Qué le pidieron a la IA y por qué?

Primero le compartimos el ZIP del proyecto original para que pudiera conocer su estructura, los archivos que contenía y el funcionamiento de la aplicación.

Después le explicamos qué necesitábamos conseguir con la migración y cuáles eran las funcionalidades que debían conservarse. A partir de esa información, le pedimos que nos orientara con un procedimiento paso a paso para pasar el frontend a React sin perder la conexión con el backend existente.

Lo hicimos de esta manera porque no teníamos conocimientos previos suficientes de React como para comenzar la migración por nuestra cuenta. Necesitábamos una orientación que tuviera en cuenta nuestro proyecto real y no solamente ejemplos generales.

La IA también nos ayudó a proponer una estructura de carpetas, identificar posibles componentes y organizar la comunicación entre el frontend y el backend.

Sin embargo, no tomamos todas sus propuestas como decisiones definitivas. Fuimos revisando cuáles se adaptaban a nuestro proyecto y cuáles podían agregar complejidad o modificar funcionalidades que ya existían.

Una vez terminada la migración, volvimos a compartir el proyecto con la IA para solicitar una revisión de posibles errores, problemas de conexión y bugs que pudieran haber quedado.

## 7. ¿Qué respuestas descartaron y qué modificaciones tuvieron que hacer manualmente?

Durante el proceso encontramos algunas respuestas de la IA que no podíamos utilizar directamente. Por ejemplo, en algunas ocasiones nos proporcionaba comandos para ejecutar en la terminal que no eran compatibles con el entorno que estábamos utilizando en Windows y Visual Studio Code. En esos casos tuvimos que revisar las instrucciones y buscar una alternativa que funcionara en nuestro entorno.

También aprendimos que no todas las sugerencias debían aplicarse automáticamente. Era necesario comprobar si tenían sentido para nuestro proyecto y si respetaban las funcionalidades que ya existían.

Cuando alguna propuesta implicaba modificar la estructura, las conexiones o la forma de trabajar del proyecto, primero revisábamos qué consecuencias podía tener antes de incorporarla.

Otro inconveniente fue el límite de uso de las versiones gratuitas de las IA y la cantidad de tokens disponibles. Esto hacía que algunas conversaciones tuvieran que interrumpirse antes de terminar el trabajo.

Para continuar con otra IA, preparábamos un resumen del proyecto, de lo que ya habíamos realizado, de los problemas encontrados y de los pasos que faltaban. De esa manera podíamos retomar el trabajo sin comenzar desde cero.

## 8. ¿Qué aprendieron utilizando IA durante este proceso?

Aprendimos que la IA puede ser una herramienta muy útil para investigar, entender conceptos y resolver dudas, pero no debe reemplazar nuestro propio razonamiento.

La utilizamos para analizar el proyecto original, comprender cómo estaba organizado, planificar los pasos de la migración y revisar el resultado final.

También aprendimos que es importante proporcionar contexto y explicar bien qué necesitamos. Cuando cambiábamos de IA por los límites de uso, teníamos que preparar un resumen detallado del trabajo realizado para que la nueva herramienta pudiera comprender el estado del proyecto y continuar con el mismo objetivo.

Además, descubrimos que no alcanza con aceptar una respuesta porque parece correcta. Tuvimos que revisar las instrucciones, adaptar algunos comandos al entorno de trabajo, comprobar que las nuevas respuestas respetaran las decisiones anteriores y probar los cambios en el navegador.

La revisión posterior del proyecto con IA también nos permitió buscar posibles errores y problemas que podían haber quedado después de la migración.

En conclusión, aprendimos que utilizar IA no significa dejar que haga todo el trabajo, sino saber qué pedirle, evaluar sus respuestas, comprobar los resultados y tomar nuestras propias decisiones.

## 9. Publicación del proyecto

Para la entrega se prevé publicar el frontend en Netlify, utilizando la versión de producción generada por Vite.

Como el backend funciona de manera independiente, la aplicación publicada necesita que el servidor esté disponible y correctamente configurado para poder iniciar sesión, cargar los contactos y utilizar las conversaciones.

También es necesario que el backend pueda conectarse a MongoDB para acceder a los datos almacenados.

Por eso, publicar el frontend no significa que toda la aplicación esté funcionando de manera independiente: también es necesario contar con el backend y la conexión a MongoDB configurados correctamente.

De esta manera, se mantiene la separación entre el frontend y el backend, pero ambos pueden trabajar en conjunto para ofrecer las funcionalidades de ChatApp.