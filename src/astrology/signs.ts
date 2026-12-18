import type { Sign, SignId } from "./types";

// Cómo se expresa una función psicológica.
export const signs = {
  aries: {
    name: "Aries",
    element: "fire",
    modality: "cardinal",
    keywords: [
      "iniciativa",
      "espontaneidad",
      "independencia",
      "emprendedor",
      "liderazgo",
      "explosivo",
    ],
    expression:
      "Da el primer paso y descubre lo que quiere a través de la acción.",
  },
  taurus: {
    name: "Tauro",
    element: "earth",
    modality: "fixed",
    keywords: [
      "estabilidad",
      "constancia",
      "sentidos",
      "procesos lentos pero seguros",
      "placer sensorial",
    ],
    expression:
      "Avanza a su ritmo y busca sostener lo que le da seguridad y disfrute.",
  },
  gemini: {
    name: "Géminis",
    element: "air",
    modality: "mutable",
    keywords: [
      "curiosidad",
      "intercambio",
      "versatilidad",
      "dualidad",
      "comunicar",
    ],
    expression:
      "Explora distintas perspectivas mediante preguntas, conversaciones y asociaciones de ideas.",
  },
  cancer: {
    name: "Cáncer",
    element: "water",
    modality: "cardinal",
    keywords: [
      "pertenencia",
      "memoria",
      "protección",
      "cuidado",
      "nutrición",
      "sensibilidad",
      "intuición",
    ],
    expression:
      "Se guía por la resonancia emocional de lo vivido y busca crear espacios de confianza.",
  },
  leo: {
    name: "Leo",
    element: "fire",
    modality: "fixed",
    keywords: [
      "creatividad",
      "expresión",
      "reconocimiento",
      "lealtad",
      "liderazgo",
    ],
    expression:
      "Busca darle un sello personal a lo que hace y compartirlo con los demás.",
  },
  virgo: {
    name: "Virgo",
    element: "earth",
    modality: "mutable",
    keywords: ["discernimiento", "detalle", "mejora", "elocuencia", "servicio"],
    expression:
      "Observa cómo funciona cada parte y ajusta lo necesario para que el conjunto funcione mejor.",
  },
  libra: {
    name: "Libra",
    element: "air",
    modality: "cardinal",
    keywords: [
      "reciprocidad",
      "negociación",
      "equilibrio",
      "indecisión",
      "intelectualidad",
      "analítico",
      "social",
    ],
    expression:
      "Considera la perspectiva del otro y busca acuerdos cuando hay deseos distintos.",
  },
  scorpio: {
    name: "Escorpio",
    element: "water",
    modality: "fixed",
    keywords: [
      "intensidad",
      "intimidad",
      "profundidad",
      "intuición",
      "transformación",
    ],
    expression:
      "Indaga en lo que queda implícito y explora cuánto puede confiar y mostrarse vulnerable.",
  },
  sagittarius: {
    name: "Sagitario",
    element: "fire",
    modality: "mutable",
    keywords: [
      "exploración",
      "sentido",
      "libertad",
      "viajes",
      "vida social",
      "expansión",
    ],
    expression:
      "Busca un sentido más amplio a través de experiencias que desafían lo aprendido.",
  },
  capricorn: {
    name: "Capricornio",
    element: "earth",
    modality: "cardinal",
    keywords: [
      "estructura",
      "objetivos",
      "disciplina",
      "trabajo",
      "límites",
      "efectividad",
      "construcción",
    ],
    expression:
      "Define una meta y organiza los pasos y recursos necesarios para alcanzarla.",
  },
  aquarius: {
    name: "Acuario",
    element: "air",
    modality: "fixed",
    keywords: [
      "autonomía",
      "comunidad",
      "innovación",
      "tecnología",
      "grupos",
      "política",
      "disociación",
    ],
    expression:
      "Toma distancia de las convenciones y busca participar en lo colectivo con un criterio propio.",
  },
  pisces: {
    name: "Piscis",
    element: "water",
    modality: "mutable",
    keywords: [
      "empatía",
      "imaginación",
      "receptividad",
      "naturaleza",
      "emocionalidad",
      "entrega",
      "fantasías",
    ],
    expression:
      "Se deja orientar por imágenes, intuiciones y emociones que percibe en su entorno.",
  },
} satisfies Record<SignId, Sign>;
