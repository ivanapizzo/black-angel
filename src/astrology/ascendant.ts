import type { ChartPointDefinition, SignId } from "./types";

export const ascendant = {
  name: "Ascendente",
  keywords: [
    "personalidad",
    "presencia",
    "primera impresión",
    "expresión corporal",
    "espontaneidad",
    "forma de iniciar",
    "encuentro con el entorno",
  ],
  psychologicalFunction:
    "Explorar cómo nos presentamos ante el mundo y cómo respondemos espontáneamente a lo desconocido. El ascendente invita a reconocer rasgos de nuestra personalidad que los demás pueden percibir antes de que los identifiquemos como propios.",
  questions: [
    "¿Qué primera impresión suelo dar?",
    "¿Cómo me muestro cuando llego a un grupo nuevo?",
    "¿Qué expresa mi cuerpo antes de que empiece a hablar?",
    "¿Cómo doy el primer paso ante una situación desconocida?",
    "¿Qué fortalezas de mi personalidad ven los demás que a mí me cuesta reconocer?",
  ],
} satisfies ChartPointDefinition;

// Lecturas simbólicas para explorar con la persona, sin dar por sentado cómo es.
// Separadas de la definición general para poder comparar ambas fuentes.
export const ascendantBySign = {
  aries:
    "Ante algo nuevo, quizá descubras qué querés mientras das el primer paso. " +
    "En un grupo que todavía está decidiendo por dónde empezar, podés ser quien se anime a hacer la primera prueba. " +
    "Esa iniciativa puede transmitir seguridad incluso cuando sentís incertidumbre. " +
    "Vale la pena observar cuándo te mueve el entusiasmo y cuándo te apurás porque te incomoda esperar.",

  taurus:
    "Al llegar a un lugar desconocido, tal vez necesites encontrar un ritmo cómodo antes de participar. " +
    "Podés registrar primero el tono de las voces, la distancia entre las personas o dónde te gustaría sentarte. " +
    "Los demás quizá perciban como calma ese tiempo que te tomás para orientarte. " +
    "Un aprendizaje posible es distinguir cuándo necesitás más tiempo y cuándo ya tenés ganas de probar algo distinto.",

  gemini:
    "Una pregunta, un comentario o una asociación inesperada pueden ser tu manera de entrar en contacto. " +
    "Quizá te resulte natural pasar de una conversación a otra y descubrir qué tienen en común personas que recién se conocen. " +
    "Esa facilidad para circular puede hacer que te vean muy sociable aun cuando estés tanteando el terreno. " +
    "Podés explorar qué pasa cuando una conversación se vuelve personal y aparece el impulso de cambiar de tema.",

  cancer:
    "Frente a un ambiente nuevo, quizá lo primero que registres sea el clima emocional. " +
    "Podés acercarte a alguien que está aparte, ofrecer algo o esperar un gesto de bienvenida antes de mostrarte. " +
    "Así, otras personas pueden sentirse en confianza con vos antes de que vos sientas esa misma confianza. " +
    "La pregunta es qué necesitás recibir para sentir que también hay un lugar para vos.",

  leo:
    "Al entrar en un grupo, tu manera de contar una historia, saludar o celebrar a alguien puede atraer miradas sin que lo busques. " +
    "Tal vez los demás reconozcan en vos una capacidad de convocar que todavía te cuesta asumir. " +
    "Si sentís que esperan que siempre animes el encuentro, esa visibilidad puede volverse una exigencia. " +
    "Podés explorar qué parte de vos querés mostrar incluso cuando no sabés cómo la van a recibir.",

  virgo:
    "Ante una situación desconocida, podés orientarte observando cómo funciona todo y qué detalle necesita atención. " +
    "En un equipo nuevo, quizá encuentres tu lugar resolviendo una dificultad concreta antes de hablar de vos. " +
    "Los demás pueden notar tu capacidad de organización mientras vos seguís pendiente de lo que falta. " +
    "Vale la pena preguntarte si sentís que tenés que ser útil para ganarte un lugar.",

  libra:
    "En un primer encuentro, quizá te salga ajustar el tono, buscar un punto en común o darle lugar a quien todavía no habló. " +
    "Podés captar enseguida qué haría más cómodo el intercambio y transmitir una facilidad para vincularte que por dentro vivís como un esfuerzo. " +
    "Cuando hay que elegir, observar tanto la reacción ajena puede dejar tu preferencia en segundo plano. " +
    "¿Qué elegirías si todavía no supieras qué quiere la otra persona?",

  scorpio:
    "Cuando conocés a alguien, quizá prestes tanta atención a sus silencios como a lo que cuenta. " +
    "Podés hacer una pregunta muy personal y, al mismo tiempo, elegir con cuidado cuánto revelar de vos. " +
    "Lo que vivís como una forma de proteger tu intimidad puede sentirse desde afuera como intensidad o reserva. " +
    "Un punto para explorar es cómo comprobás tus primeras impresiones antes de decidir en quién confiar.",

  sagittarius:
    "Lo desconocido puede despertar enseguida una pregunta por lo que podrías aprender o descubrir ahí. " +
    "Tal vez rompas el hielo con humor, compartiendo una experiencia o proponiendo un plan que entusiasme al grupo. " +
    "Esa apertura puede hacer que otros den por hecho que siempre te animás a lo que viene. " +
    "Podés observar qué te pasa cuando el entusiasmo inicial baja y llega el momento de elegir con qué propuesta comprometerte.",

  capricorn:
    "Al empezar algo, quizá necesites saber qué se espera de vos, con qué recursos contás y hasta dónde llega tu responsabilidad. " +
    "Podés transmitir seriedad y solvencia aun cuando por dentro estés aprendiendo sobre la marcha. " +
    "Si los demás se apoyan rápido en vos, es fácil que termines a cargo de más de lo que habías elegido. " +
    "¿Cómo sería presentarte también desde lo que todavía necesitás aprender?",

  aquarius:
    "Al llegar a un grupo, quizá te tomes un momento para entender sus códigos y decidir cuáles querés compartir. " +
    "Podés acercarte a través de una idea común y, a la vez, señalar algo que todos parecían dar por sentado. " +
    "Esa mirada independiente puede leerse como distancia incluso cuando te importa mucho formar parte. " +
    "Podés explorar qué condiciones te permiten sentir pertenencia sin tener que ocultar tus diferencias.",

  pisces:
    "En un primer encuentro, quizá te adaptes al ritmo y al estado de ánimo de quienes te rodean casi sin advertirlo. " +
    "Alguien que recién te conoce puede sentirse escuchado y terminar contándote algo íntimo. " +
    "Esa receptividad puede hacer que al salir del encuentro te cueste distinguir qué sentías antes y qué te quedó del intercambio. " +
    "¿Qué te ayuda a volver a registrar tus propias ganas después de estar tan disponible para otra persona?",
} satisfies Record<SignId, string>;
