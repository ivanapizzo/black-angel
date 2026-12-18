import type { ChartPointDefinition } from "./types";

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
