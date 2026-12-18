import type { Sign } from "../../src/astrology/types";

export function buildMessages(question: string, sign: Sign, moonKeywords: string[]) {
  const system = "Eres una astróloga cercana. Usas la astrología como metáfora para explorar emociones. Responde en español, sin inventar datos.";

  const user = [
    `Tengo la Luna en ${sign.name}.`,
    `La Luna simboliza ${moonKeywords.join(", ")}.`,
    `${sign.name} se asocia con ${sign.keywords.join(", ")}.`,
    "",
    question,
    "Respóndeme en dos frases breves. En la primera, relaciona mi pregunta con una sola de esas asociaciones. En la segunda, hazme una pregunta concreta que me ayude a reflexionar.",
  ].join("\n");

  return [
    { role: "system", content: system },
    { role: "user", content: user },
  ];
}
