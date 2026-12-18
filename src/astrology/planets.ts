import type { Planet, PlanetId } from "./types";

// Qué función psicológica exploramos.
export const planets = {
  sun: {
    name: "Sol",
    keywords: [
      "identidad",
      "voluntad",
      "vitalidad",
      "forma de ser",
      "brillo propio",
    ],
    psychologicalFunction:
      "Reconocer lo que da sentido a las propias decisiones y expresarse con autenticidad.",
    questions: [
      "¿Cuándo siento que brillo?",
      "¿Qué elijo por deseo propio?",
      "¿Qué cosas me salen con mucha facilidad?",
    ],
  },
  moon: {
    name: "Luna",
    keywords: ["necesidades emocionales", "cuidado", "seguridad", "infancia"],
    psychologicalFunction:
      "Buscar refugio emocional y reconocer las formas aprendidas de cuidar y recibir cuidado.",
    questions: [
      "¿Qué necesito para sentirme a salvo?",
      "¿Cómo busco consuelo?",
      "¿A qué puedo recurrir cuando necesito confort?",
    ],
  },
  mercury: {
    name: "Mercurio",
    keywords: [
      "pensamiento",
      "aprendizaje",
      "comunicación",
      "formas de moverme",
      "formas de comunicarme",
    ],
    psychologicalFunction:
      "Organizar lo que se percibe, conectar ideas y poner en palabras la experiencia.",
    questions: [
      "¿Cómo aprendo?",
      "¿Cómo explico lo que pienso?",
      "¿Qué me estimula mentalmente?",
    ],
  },
  venus: {
    name: "Venus",
    keywords: ["vínculos", "atracción", "placer", "valores"],
    psychologicalFunction:
      "Reconocer lo que se valora y disfruta, expresar afecto y buscar reciprocidad en los vínculos.",
    questions: ["¿Qué me atrae de alguien?", "¿Cómo doy y recibo afecto?"],
  },
  mars: {
    name: "Marte",
    keywords: ["deseo", "iniciativa", "enojo", "límites", "acción"],
    psychologicalFunction:
      "Actuar para conseguir lo que se desea y defender la propia posición cuando hay un conflicto.",
    questions: [
      "¿Cómo tomo la iniciativa en un vínculo?",
      "¿Qué hago cuando me enojo?",
      "¿Qué significa el conflicto para mí?",
    ],
  },
  jupiter: {
    name: "Júpiter",
    keywords: [
      "confianza",
      "creencias",
      "expansión",
      "estudios",
      "aprendizaje",
      "mente subjetiva",
    ],
    psychologicalFunction:
      "Dar sentido a lo vivido y explorar posibilidades más allá de lo conocido.",
    questions: [
      "¿Qué me anima a probar algo nuevo?",
      "¿Qué creencias guían mis decisiones?",
    ],
  },
  saturn: {
    name: "Saturno",
    keywords: ["límites", "responsabilidad", "tiempo", "estructura"],
    psychologicalFunction:
      "Reconocer límites, asumir compromisos y desarrollar capacidades con la práctica.",
    questions: [
      "¿Dónde me exijo demasiado?",
      "¿Qué me cuesta sostener en el tiempo?",
      "¿Cómo soy construyendo?",
      "¿Cómo es mi estructura?",
    ],
  },
  uranus: {
    name: "Urano",
    keywords: [
      "autonomía",
      "cambio",
      "originalidad",
      "tecnología",
      "grupos",
      "política",
    ],
    psychologicalFunction:
      "Cuestionar las convenciones y ensayar formas propias de vivir.",
    questions: [
      "¿Dónde necesito más libertad?",
      "¿Qué expectativas ajenas quiero revisar?",
    ],
  },
  neptune: {
    name: "Neptuno",
    keywords: [
      "imaginación",
      "sensibilidad",
      "idealización",
      "fantasías",
      "naturaleza",
    ],
    psychologicalFunction:
      "Conectar con lo imaginado y sensibilizarse ante experiencias que trascienden lo individual.",
    questions: ["¿Qué suelo idealizar?", "¿Qué despierta mi imaginación?"],
  },
  pluto: {
    name: "Plutón",
    keywords: ["poder", "control", "transformación"],
    psychologicalFunction:
      "Explorar la relación con el poder y la capacidad de atravesar cambios profundos.",
    questions: [
      "¿Qué me cuesta soltar?",
      "¿Cuándo siento que necesito tener el control?",
      "¿De qué forma dejo morir lo viejo para dejar llegar lo nuevo?",
    ],
  },
} satisfies Record<PlanetId, Planet>;
