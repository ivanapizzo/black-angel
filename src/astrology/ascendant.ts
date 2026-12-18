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
    "Decimos que es visto como un reflejo de los rasgos de nuestra personalidad y de como nos perciben los demás. Muestra como nos desenvolvemos socialmente y como nos relacionamos con el mundo exterior",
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
    "Ante algo nuevo, quizá descubras qué querés mientras das el primer paso",
    "Dar el primer paso, tomar las riendas de una situación y nunca estancarte en la incomodidad, aunque eso signifique dejarla para mas tarde",
    "Esa iniciativa puede transmitir seguridad incluso cuando sentís incertidumbre. También puede haber cierta impaciencia y mucha energía para avanzar",
    "Vale la pena observar cuándo te mueve el entusiasmo y cuándo te apurás porque te incomoda esperar",
  ].join("\n"),

  taurus: [
    "Al llegar a un lugar desconocido, tal vez necesites encontrar un ritmo cómodo antes de participar y si hay comida, mejor",
    "Podrías dar un abrazo, querer comer o tomar algo y buscar un lugar cómodo para sentirte pleno. También soles enfocarte en tu futuro y objetivos",
    "Los demás perciben que sos paciente y que valoras la seguridad económica y material como así los placeres sensoriales y una buena siesta",
    "Un aprendizaje posible es distinguir cuando hay inflexibilidad ante circustancias desconocidas u opuestas a tus creencias",
  ].join("\n"),

  gemini: [
    "Una pregunta, un comentario o una asociación inesperada pueden ser tu manera de entrar en contacto. La segunda vez que te miras ya estas debatiendo sobre algún tópico, haciendo un chiste o quizás ya aparezcas en la otra punta del lugar",
    "Quizá te resulte natural pasar de una conversación a otra y descubrir qué tienen en común personas que recién se conocen",
    "Puedes mostrarte muy entusiasmado con un proyecto y después dejarlo en el olvido cuando pasas a otro",
    "Podés explorar qué pasa cuando una conversación se vuelve personal y aparece el impulso de cambiar de tema",
    "tenes la capacidad mental para llevar una situación a donde te gustaría que este y las personas te sienten divertido y compañero",
  ].join("\n"),

  cancer: [
    "Frente a un ambiente nuevo, quizá lo primero que registres sea el clima emocional",
    "Buscar un lugar donde te sientas cómodo o un círculo pequeño donde haya cercanía",
    "Expresas ternura y contención. Los demás te ven como quien lleva cuidado y amor a un lugar",
    "A veces, tu mood instantaneo no es un escaneo de la situación actual, sino una sensación que prevalece con fuerza adentro tuyo. Escuchala",
    "Tenés mucha imaginación y fortaleza interna. Sabes hacer sentir bien a los demás porque tu nivel de empatía es muy grande y sabes exactamente como ayudar",
  ].join("\n"),

  leo: [
    "Sea la impresión que sea, todos te miran. Tenés un carisma difícil de ignorar y sabes llamar la atención",
    "Sos muy creativo para expresarte y disfrutas de un ambiente estimulante",
    "Tienes mucho carisma. Sos una persona que se siente cómoda habitándose a sí misma y que disfruta de que los demás la aprecien, aunque a veces sos un poco dramático y teatral",
    "Sos líder y leal. La dulzura y la compañía son dos de tus fortalezas",
  ].join("\n"),

  virgo: [
    "Ante una situación desconocida, podés orientarte observando cómo funciona todo y qué detalle necesita atención. Te gusta hablar con propiedad y elocuencia. Crees que hay muchas palabras en el mundo como para usar siempre las mismas",
    "En un equipo nuevo, quizá encuentres tu lugar resolviendo una dificultad concreta antes de hablar de vos",
    "Vale la pena preguntarte si sentís que tenés que ser útil para ganarte un lugar. No puedes controlarlo todo y no necesitas hacerlo para tener el mando de la situación",
    "Los demás pueden notar tu capacidad de organización mientras vos seguís pendiente de lo que falta. Sos muy servicial y te gusta atender las necesidades de otros",
  ].join("\n"),

  libra: [
    "Probablemente tu outfit diga mucho de quien sos. Muchos librianos saben todo lo que sucede en el mundo de la moda. Sos analítico y resolutivo",
    "Podés captar enseguida qué haría más cómodo el intercambio y transmitir una facilidad para vincularte que por dentro vivís como un esfuerzo. Cuanta mas gente, mejor: te encanta conocer personas nuevas y diferentes. Siempre hay una forma de arte que es fundamental para vos ya que disfrutas de la belleza de la vida",
    "Cuando hay que elegir, observar tanto la reacción ajena puede dejar tu preferencia en segundo plano",
    "¿Qué elegirías si todavía no supieras qué quiere la otra persona y no tuvieses mucho tiempo?",
  ].join("\n"),

  scorpio: [
    "Cuando conocés a alguien, quizá prestes tanta atención a sus silencios como a lo que cuenta",
    "Quizás, también analices cada movimiento de su cuerpo y de su cara para saber que es lo que esta pensando. Sos muy detallista y te encanta saber que es lo que experimentan otras personas",
    "Podés hacer una pregunta muy personal y, al mismo tiempo, elegir con cuidado cuánto revelar de ti",
    "Lo que vivís como una forma de proteger tu intimidad puede sentirse desde afuera como intensidad o reserva",
    "Nada es lo suficientemente tabú para ti. El sexo, la muerte, el dinero y la política son cosas de la vida. No te importa la superficialidad: sos profundo e intuitivo. No te importa lo que piensen de ti y no pierdes el tiempo en un lugar donde no hay alma",
  ].join("\n"),

  sagittarius: [
    "Sos el alma de la fiesta y aceptas la que venga. Te divierte la impermanencia y fluir de aquí para allá sin destino alguno. Lo desconocido puede despertar enseguida una pregunta por lo que podrías aprender o descubrir ahí",
    "Tal vez rompas el hielo con humor, compartiendo una experiencia o proponiendo un plan que entusiasme al grupo. Te gustan las conversaciones filosóficas pero solo si no hay que hablar de situaciones incómodas",
    "Esa apertura puede hacer que otros den por hecho que siempre te animás a lo que viene",
    "Si vas por la vida de experiencia en experiencia y sientes que no te quedas en ningún lugar, quizás haya llegado la hora de examinar en tu interior que es lo que quieres de verdad y como llegar a ello, aunque eso implique renunciar a otras opciones",
  ].join("\n"),

  capricorn: [
    "Al empezar algo, quizá necesites saber qué se espera de vos, con qué recursos contás y hasta dónde llega tu responsabilidad. Proyectas coherencia interna, límites y seguridad",
    "Podés transmitir seriedad y solvencia aun cuando por dentro estés aprendiendo sobre la marcha. No te gusta especular, mejor hablar con números y evidencia",
    "Si los demás se apoyan rápido en vos, es fácil que termines a cargo de más de lo que habías elegido",
    "Sos muy independiente y cuando alguien quiera la verdad, por mas cruda que sea, siempre pueden contar con vos. Preferis las experiencias tanglibles a las filosóficas o espirituales",
  ].join("\n"),

  aquarius: [
    "Al llegar a un grupo, quizá te tomes un momento para entender sus códigos y decidir cuáles querés compartir. También puede que identifiques a los demás por sus ideologías políticas y valores",
    "Podés acercarte a través de una idea común y, a la vez, señalar algo que todos parecían dar por sentado. Tu originalidad se nota siempre",
    "Esa mirada independiente puede leerse como distancia incluso cuando te importa mucho formar parte. Podrías disociar más de la cuenta y permanecer en tu mente al punto de que parezca que no estás ahí",
    "Podés explorar qué condiciones te permiten sentir pertenencia sin tener que ocultar tus diferencias. Sos innovador y rebelde: no seguís las reglas de nadie y pensas por vos mismo, aunque siempre abogas por el bien común",
  ].join("\n"),

  pisces: [
    "En un primer encuentro, quizá te adaptes al ritmo y al estado de ánimo de quienes te rodean casi sin advertirlo. Ojalá que haya animales o estes al aire libre",
    "Alguien que recién te conoce puede sentirse escuchado y terminar contándote algo íntimo. Sabes dar compañía, sos cálido y se nota",
    "Esa receptividad puede hacer que al salir del encuentro te cueste distinguir qué sentías antes y qué te quedó del intercambio ya que sos sensible y no quieres que nadie sufra",
    "¿Qué te ayuda a volver a registrar tus propias ganas después de estar tan disponible para otra persona? Sabes dejar tu ego de lado y todos quieren compartir con vos porque sienten tu suavidad y dulzura",
  ].join("\n"),
} satisfies Record<SignId, string>;
