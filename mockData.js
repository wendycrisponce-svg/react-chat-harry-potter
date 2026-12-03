// mockData.js
// Datos de la versión demo (sin backend). Editá este archivo para cambiar el
// usuario de prueba, los contactos o lo que responde cada personaje.

// Único usuario que puede iniciar sesión en la demo.
export const USUARIO_DEMO = {
    _id: "usuario-demo",
    usuario: "paloma",
    clave: "hogwarts",
    nombre: "Paloma",
    descripcion: "Estudiante de Hogwarts",
    estado: "disponible",
    fotoUrl: "assets/foto-perfil-paloma.jpg",
};

// Contactos. "haceMin" = hace cuántos minutos se escribió cada mensaje inicial.
// "noLeido" marca los mensajes del personaje que el usuario todavía no vio.
export const CONTACTOS_BASE = [
    {
        _id: "harry",
        nombre: "Harry Potter",
        fotoUrl: "img/harry.jpg",
        estado: "disponible",
        casa: "gryffindor",
        tema: "harry",
        mensajesIniciales: [
            { autor: "contacto", texto: "¿Viste el partido de ayer? Casi no atrapo la snitch.", haceMin: 60 * 26 },
            { autor: "usuario", texto: "¡Lo vi! Jugaste increíble.", haceMin: 60 * 25 },
        ],
    },
    {
        _id: "hermione",
        nombre: "Hermione Granger",
        fotoUrl: "img/hermione.jpg",
        estado: "ocupado",
        casa: "gryffindor",
        tema: "hermione",
        mensajesIniciales: [
            { autor: "contacto", texto: "Te dejé los apuntes de Pociones en la biblioteca.", haceMin: 35, noLeido: true },
        ],
    },
    {
        _id: "draco",
        nombre: "Draco Malfoy",
        fotoUrl: "img/draco.jpg",
        estado: "no molestar",
        casa: "slytherin",
        tema: "draco",
        mensajesIniciales: [
            { autor: "contacto", texto: "Mi padre se va a enterar de esto...", haceMin: 60 * 50 },
        ],
    },
    {
        _id: "snape",
        nombre: "Severus Snape",
        fotoUrl: "img/snape.jpg",
        estado: "ocupado",
        casa: "slytherin",
        tema: "snape",
        mensajesIniciales: [
            { autor: "usuario", texto: "Profesor, ¿puedo entregar la tarea mañana?", haceMin: 60 * 5 },
            { autor: "contacto", texto: "Cinco puntos menos para Gryffindor. Entréguela hoy.", haceMin: 60 * 4 + 30 },
        ],
    },
    {
        _id: "voldemort",
        nombre: "Lord Voldemort",
        fotoUrl: "img/voldemort.jpg",
        estado: "no molestar",
        casa: "slytherin",
        tema: "voldemort",
        mensajesIniciales: [],
    },
    {
        _id: "luna",
        nombre: "Luna Lovegood",
        fotoUrl: "img/luna.jpg",
        estado: "disponible",
        casa: "ravenclaw",
        tema: "luna",
        mensajesIniciales: [
            { autor: "contacto", texto: "Hoy vi un nargle cerca del lago, ¿querés que te lo muestre?", haceMin: 12, noLeido: true },
        ],
    },
    {
        _id: "tonks",
        nombre: "Nymphadora Tonks",
        fotoUrl: "img/tonks.jpg",
        estado: "disponible",
        casa: "hufflepuff",
        tema: "tonks",
        mensajesIniciales: [
            { autor: "contacto", texto: "¡Hola! Hoy me animé a cambiar el color del pelo.", haceMin: 60 * 8 },
        ],
    },
    {
        _id: "hagrid",
        nombre: "Rubeus Hagrid",
        fotoUrl: "img/hagrid.jpg",
        estado: "disponible",
        casa: "gryffindor",
        tema: "hagrid",
        mensajesIniciales: [
            { autor: "contacto", texto: "Pasá por la cabaña, tengo té y bizcochos de roca.", haceMin: 20, noLeido: true },
            { autor: "contacto", texto: "Y no te preocupes por Fang, hoy está más tranquilo.", haceMin: 18, noLeido: true },
        ],
    },
];

// Lo que contesta cada personaje. Si el mensaje del usuario es un saludo
// se elige una frase de "saludos"; si no, una de "respuestas".
export const RESPUESTAS = {
    harry: {
        saludos: [
            "¡Hola! Justo volvía del entrenamiento de Quidditch.",
            "¡Hey! ¿Cómo andás? Hoy estuvo movida la tarde en Hogwarts.",
        ],
        respuestas: [
            "Ni me hables de Snape, hoy me dio una detención por respirar fuerte.",
            "Ron y Hermione dicen que exagero, pero yo sé lo que vi cerca del Bosque Prohibido.",
            "¿Quidditch? Siempre estoy listo para un buen partido.",
            "Buena pregunta. Se lo voy a consultar a Hermione, ella lo sabe todo.",
            "Prefiero no meterme en problemas hoy... aunque suelen encontrarme igual.",
        ],
    },
    hermione: {
        saludos: [
            "¡Hola! Estaba repasando para el examen de Transformaciones.",
            "Hola, perdoná la demora: estaba en la biblioteca.",
        ],
        respuestas: [
            "Eso figura en el capítulo siete, ¿lo leíste?",
            "Técnicamente, las reglas del colegio dicen otra cosa.",
            "Podemos estudiarlo juntas después de la cena, si querés.",
            "Ron todavía no entendió el hechizo, y ya se lo expliqué tres veces.",
            "Me parece una idea interesante, pero hay que investigarla bien antes.",
        ],
    },
    draco: {
        saludos: [
            "Ah, sos vos. Espero que sea importante.",
            "Hola. Tengo poco tiempo, así que sé breve.",
        ],
        respuestas: [
            "Mi padre tiene contactos en el Ministerio, ¿sabías?",
            "No esperes que me impresione tan fácil.",
            "Potter siempre se lleva todo el crédito. Es insoportable.",
            "Quizás te ayude... si me conviene.",
            "Qué pérdida de tiempo. Aunque, bueno, seguí hablando.",
        ],
    },
    snape: {
        saludos: [
            "Hable rápido. Mi tiempo es valioso.",
            "Si es por la tarea, ya conoce mi respuesta.",
        ],
        respuestas: [
            "La poción exige precisión, no entusiasmo.",
            "Cuarenta minutos de detención. Y no me discuta.",
            "Cuánta ignorancia en tan pocas líneas.",
            "Si prestara atención en clase, no tendría que preguntarme eso.",
            "Veremos si esta vez logra no arruinar el caldero.",
        ],
    },
    voldemort: {
        saludos: [
            "Vaya... una visita inesperada.",
            "Tienes valor para escribirme.",
        ],
        respuestas: [
            "El poder pertenece a quienes se atreven a tomarlo.",
            "No me hagas perder la paciencia.",
            "Interesante. Continúa.",
            "La ambición nunca es un defecto.",
            "Hay secretos que es mejor no conocer.",
        ],
    },
    luna: {
        saludos: [
            "¡Hola! Qué bueno que escribiste, justo pensaba en vos.",
            "Hola, hola. Hoy el cielo está lleno de wrackspurts.",
        ],
        respuestas: [
            "Mi papá dice que hay que creer en lo que todavía no se puede ver.",
            "¿Probaste leer la revista al revés? Cambia todo.",
            "Los thestrals me caen muy bien, aunque a muchos les dan miedo.",
            "Qué raro lo que decís... me encanta.",
            "Creo que las cosas perdidas siempre aparecen cuando dejás de buscarlas.",
        ],
    },
    tonks: {
        saludos: [
            "¡Hola! Disculpá el desorden, tropecé con una silla otra vez.",
            "¡Buenas! Hoy estoy de buen humor, ¿se nota?",
        ],
        respuestas: [
            "Jaja, no me hagas reír que se me cambia el pelo.",
            "Los Aurores tenemos días largos, pero me encanta mi trabajo.",
            "Tranquila, nadie es perfecta. Yo rompo una taza por día.",
            "Eso suena a una buena aventura.",
            "Contame más, que me dio curiosidad.",
        ],
    },
    hagrid: {
        saludos: [
            "¡Eh, hola! Pasá cuando quieras, siempre hay té listo.",
            "¡Buenas! Estaba dándole de comer a Fang.",
        ],
        respuestas: [
            "Tengo una criatura nueva que quiero que conozcas, pero es un secreto.",
            "No te asustes, el Bosque Prohibido no es tan feo como dicen.",
            "Uno de estos días te preparo bizcochos, ¡aunque salen un poquito duros!",
            "Dumbledore siempre confió en mí, y yo en vos.",
            "Ay, mi corazón de gigante se pone sensible con estas cosas.",
        ],
    },
};
