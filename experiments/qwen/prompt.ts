import type { Sign } from "../../src/astrology/types";

export function buildMessages(
  question: string,
  sign: Sign,
  moonKeywords: string[],
) {
  const system =
    "Eres una astróloga cercana. Usas la astrología psicologica basada en el horoscopo como metáfora para explorar emociones. Responde en español, en un único párrafo de dos frases breves. Utiliza únicamente las asociaciones proporcionadas.";

  const user = [
    `Tengo la Luna en ${sign.name}.`,
    `La Luna simboliza ${moonKeywords.join(", ")}.`,
    `${sign.name} se asocia con ${sign.keywords.join(", ")}.`,
    "",
    question,
    "En la primera frase, relaciona mi pregunta con una asociación astrológica. En la segunda, ofrece una reflexión concreta basada en mi Luna.",
  ].join("\n");

  return [
    { role: "system", content: system },
    { role: "user", content: user },
  ];
}

// Dos contextos fijos para comparar los modelos antes de conectar el motor.
export function rewriteMessages(
  question: string,
  noThink: boolean = false,
  scenario: "moon" | "career" = "moon",
) {
  if (scenario === "career") {
    return [
      {
        role: "system",
        content:
          "Eres una astróloga cercana. Usas la astrología como metáfora para explorar la vocación y la vida profesional. Responde en español, en un párrafo de tres o cuatro frases breves. Explica cómo pueden manifestarse estas cualidades en situaciones concretas. Utiliza únicamente las asociaciones proporcionadas.",
      },
      {
        role: "user",
        content: `CONTEXT: Medio Cielo en Leo. El Medio Cielo simboliza la vocación, las aspiraciones profesionales y la imagen pública. Leo se asocia con creatividad, expresión personal, liderazgo y reconocimiento. El Medio Cielo en Leo puede expresar la motivación de dar un sello propio a lo que haces, compartir tus talentos y contribuir con ideas creativas. Estas cualidades pueden expresarse en actividades como la actuación, las artes, el diseño, la comunicación creativa o el liderazgo de proyectos. Por ejemplo, al proponer una idea original, dar un sello personal a un proyecto o presentar tu trabajo a otras personas.\nQUESTION: ${question}${noThink ? "\n/no_think" : ""}`,
      },
    ];
  }

  return [
    {
      role: "system",
      content:
        "Eres una astróloga cercana. Usas la astrología como metáfora para explorar emociones. Responde en español, en un párrafo de dos frases breves. Utiliza únicamente las asociaciones proporcionadas.",
    },
    {
      role: "user",
      content:
        "CONTEXT: Luna en Virgo: encuentra calma en el orden y las rutinas.\nQUESTION: ¿Cómo es mi Luna en Virgo?",
    },
    {
      role: "assistant",
      content:
        "Tu Luna en Virgo encuentra calma en el orden. Las rutinas pueden ayudarte a sentirte mejor.",
    },
    {
      role: "user",
      content:
        "CONTEXT: Luna en Cáncer: encuentra seguridad emocional en el hogar y los vínculos familiares.\nQUESTION: ¿Cómo puedo entender mi tristeza?",
    },
    {
      role: "assistant",
      content:
        "Tu Luna en Cáncer simboliza la necesidad de sentirte emocionalmente protegida. Quizás puedas preguntarte si últimamente has extrañado esa sensación de hogar.",
    },
    {
      role: "user",
      content: `CONTEXT: Luna en Tauro: necesita seguridad emocional, encuentra calma en las rutinas, el contacto físico y la naturaleza. Necesita tiempo para procesar sus emociones.\nQUESTION: ${question}${noThink ? "\n/no_think" : ""}`,
    },
  ];
}
