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
    "Decimos que es visto como un reflejo de los rasgos de nuestra personalidad y de cómo nos perciben los demás. Muestra cómo nos desenvolvemos socialmente y cómo nos relacionamos con el mundo exterior",
  questions: [
    "¿Qué primera impresión suelo dar?",
    "Mis reacciones:",
    "¿Qué expresa mi cuerpo antes de que empiece a hablar?",
    "¿Cómo doy el primer paso ante una situación desconocida?",
    "¿Qué fortalezas de mi personalidad ven los demás que a mí me cuesta reconocer?",
  ],
} satisfies ChartPointDefinition;

// Lecturas simbólicas para explorar con la persona, sin dar por sentado cómo es.
// Separadas de la definición general para poder comparar ambas fuentes.
export const ascendantBySign = {
  aries: [
    "Ante algo nuevo, quizá descubras qué quieres mientras das el primer paso",
    "Sueles dar el primer paso, tomar las riendas de una situación y evitar estancarte en la incomodidad, aunque eso signifique dejarla para más tarde",
    "Esa iniciativa puede transmitir seguridad incluso cuando sientes incertidumbre. También puede haber cierta impaciencia y mucha energía para avanzar",
    "Vale la pena observar cuándo te mueve el entusiasmo y cuándo te apuras porque te incomoda esperar",
  ].join("\n"),

  taurus: [
    "Al llegar a un lugar desconocido, tal vez necesites encontrar un ritmo cómodo antes de participar. Y si hay comida, mejor",
    "Podrías dar un abrazo, querer comer o tomar algo y buscar un lugar cómodo para sentirte pleno. También sueles enfocarte en tu futuro y objetivos",
    "Los demás perciben que eres paciente y que valoras la seguridad económica y material así como los placeres sensoriales y una buena siesta",
    "Un aprendizaje posible es distinguir cuándo hay inflexibilidad ante circunstancias desconocidas u opuestas a tus creencias",
  ].join("\n"),

  gemini: [
    "Una pregunta, un comentario o una asociación inesperada pueden ser tu manera de entrar en contacto. Cuando te das cuenta, ya estás debatiendo sobre algún tópico, haciendo un chiste o quizás ya estés en la otra punta del lugar",
    "Quizá te resulte natural pasar de una conversación a otra y descubrir qué tienen en común personas que recién se conocen",
    "Puedes mostrarte muy entusiasmado con un proyecto y después dejarlo en el olvido cuando pasas a otro",
    "Puedes explorar qué pasa cuando una conversación se vuelve personal y aparece el impulso de cambiar de tema",
    "Tienes la capacidad mental para llevar una situación adonde te gustaría que llegara y los demás te ven como alguien divertido y buen compañero",
  ].join("\n"),

  cancer: [
    "Frente a un ambiente nuevo, quizá lo primero que registres sea el clima emocional",
    "Puedes buscar un lugar donde te sientas cómodo o un círculo pequeño donde haya cercanía",
    "Expresas ternura y contención. Los demás te ven como quien lleva cuidado y amor a un lugar",
    "A veces, tu mood instantáneo no es un escaneo de la situación actual, sino una sensación que prevalece con fuerza dentro de ti. Escúchala",
    "Tienes mucha imaginación y fortaleza interna. Sabes hacer sentir bien a los demás porque tu nivel de empatía es muy grande y sabes exactamente cómo ayudar",
  ].join("\n"),

  leo: [
    "Sea la impresión que sea, todos te miran. Tienes un carisma difícil de ignorar y sabes llamar la atención",
    "Eres muy creativo para expresarte y disfrutas de un ambiente estimulante",
    "Tienes mucho carisma. Eres una persona que se siente cómoda habitándose a sí misma y que disfruta de que los demás la aprecien, aunque a veces eres un poco dramático y teatral",
    "Eres líder y leal. La dulzura y la compañía son dos de tus fortalezas",
  ].join("\n"),

  virgo: [
    "Ante una situación desconocida, puedes orientarte observando cómo funciona todo y qué detalle necesita atención. Te gusta hablar con propiedad y elocuencia. Crees que hay muchas palabras en el mundo como para usar siempre las mismas",
    "En un equipo nuevo, quizá encuentres tu lugar resolviendo una dificultad concreta antes de hablar de ti",
    "Vale la pena preguntarte si sientes que tienes que ser útil para ganarte un lugar. No puedes controlarlo todo y no necesitas hacerlo para tener el mando de la situación",
    "Los demás pueden notar tu capacidad de organización mientras tú sigues pendiente de lo que falta. Eres muy servicial y te gusta atender las necesidades de otros",
  ].join("\n"),

  libra: [
    "Probablemente tu outfit diga mucho de quién eres. Muchos librianos saben todo lo que sucede en el mundo de la moda. Eres analítico y resolutivo",
    "Puedes captar enseguida qué haría más cómodo el intercambio y transmitir una facilidad para vincularte que por dentro vives como un esfuerzo. Cuanta más gente, mejor: te encanta conocer personas nuevas y diferentes. Siempre hay una forma de arte que es fundamental para ti, ya que disfrutas de la belleza de la vida",
    "Cuando hay que elegir, observar tanto la reacción ajena puede dejar tu preferencia en segundo plano",
    "¿Qué elegirías si todavía no supieras qué quiere la otra persona y no tuvieses mucho tiempo?",
  ].join("\n"),

  scorpio: [
    "Tu presencia puede resultar magnética y llamativa, incluso cuando permaneces en silencio. Los demás pueden percibir cierta intensidad en ti y, a medida que te conocen, descubrir tu profundidad y tu capacidad de observación",
    "Cuando conoces a alguien, quizá prestes tanta atención a sus silencios como a lo que cuenta",
    "Quizás también analices cada movimiento de su cuerpo y de su cara para saber qué es lo que está pensando. Eres muy detallista y te encanta saber qué es lo que experimentan otras personas",
    "Puedes hacer una pregunta muy personal y, al mismo tiempo, elegir con cuidado cuánto revelar de ti",
    "Lo que vives como una forma de proteger tu intimidad puede sentirse desde afuera como intensidad o reserva",
    "Nada es lo suficientemente tabú para ti. El sexo, la muerte, el dinero y la política son cosas de la vida. No te importa la superficialidad: eres profundo e intuitivo. No te importa lo que piensen de ti y no pierdes el tiempo en un lugar donde no hay alma",
  ].join("\n"),

  sagittarius: [
    "Eres el alma de la fiesta y aceptas la que venga. Te divierte la impermanencia y fluir de aquí para allá sin destino alguno. Lo desconocido puede despertar enseguida una pregunta por lo que podrías aprender o descubrir ahí",
    "Tal vez rompas el hielo con humor, compartiendo una experiencia o proponiendo un plan que entusiasme al grupo. Te gustan las conversaciones filosóficas, pero solo si no hay que hablar de situaciones incómodas",
    "Esa apertura puede hacer que otros den por hecho que siempre te animas a lo que viene",
    "Si vas por la vida de experiencia en experiencia y sientes que no te quedas en ningún lugar, quizás haya llegado la hora de examinar en tu interior qué es lo que quieres de verdad y cómo llegar a ello, aunque eso implique renunciar a otras opciones",
  ].join("\n"),

  capricorn: [
    "Al empezar algo, quizá necesites saber qué se espera de ti, con qué recursos cuentas y hasta dónde llega tu responsabilidad. Proyectas coherencia interna, límites y seguridad",
    "Puedes transmitir seriedad y solvencia aun cuando por dentro estés aprendiendo sobre la marcha. No te gusta especular, mejor hablar con números y evidencia",
    "Si los demás se apoyan rápido en ti, es fácil que termines a cargo de más de lo que habías elegido",
    "Eres muy independiente y cuando alguien quiera la verdad, por más cruda que sea, siempre puede contar contigo. Prefieres las experiencias tangibles a las filosóficas o espirituales",
  ].join("\n"),

  aquarius: [
    "Al llegar a un grupo, quizá te tomes un momento para entender sus códigos y decidir cuáles quieres compartir. También puede que identifiques a los demás por sus ideologías políticas y valores",
    "Puedes acercarte a través de una idea común y, a la vez, señalar algo que todos parecían dar por sentado. Tu originalidad se nota siempre",
    "Esa mirada independiente puede leerse como distancia incluso cuando te importa mucho formar parte. Podrías disociar más de la cuenta y permanecer en tu mente hasta el punto de que parezca que no estás ahí",
    "Puedes explorar qué condiciones te permiten sentir pertenencia sin tener que ocultar tus diferencias. Eres innovador y rebelde: no sigues las reglas de nadie y piensas por ti mismo, aunque siempre abogas por el bien común",
  ].join("\n"),

  pisces: [
    "En un primer encuentro, quizá te adaptes al ritmo y al estado de ánimo de quienes te rodean casi sin advertirlo. Ojalá que haya animales o estés al aire libre",
    "Alguien que recién te conoce puede sentirse escuchado y terminar contándote algo íntimo. Sabes dar compañía, eres cálido y se nota",
    "Esa receptividad puede hacer que al salir del encuentro te cueste distinguir qué sentías antes y qué te quedó del intercambio ya que eres sensible y no quieres que nadie sufra",
    "¿Qué te ayuda a volver a registrar tus propias ganas después de estar tan disponible para otra persona? Sabes dejar tu ego de lado y todos quieren compartir contigo porque sienten tu suavidad y dulzura",
  ].join("\n"),
} satisfies Record<SignId, string>;
