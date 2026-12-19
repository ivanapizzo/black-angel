import type { ReadingContext } from "../../src/astrology/context";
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

function describeFunction(point: NonNullable<ReadingContext["natal"]>["placements"][number]["point"]) {
  return "psychologicalFunction" in point
    ? point.psychologicalFunction
    : "Vocación, aspiraciones profesionales e imagen pública";
}

// Presentamos solo las posiciones relevantes, sin repetir todo el catálogo.
export function formatReadingContext(context: ReadingContext): string {
  const lines = [`Tema: ${context.topic.name}.`];

  if (!context.natal) {
    lines.push("No hay carta natal. Las siguientes son referencias simbólicas generales:");
    for (const point of context.references.points) {
      lines.push(`${point.priority === "primary" ? "Energía principal" : "Energía complementaria"} — ${point.name}: ${describeFunction(point)}.`);
    }
    for (const sign of context.references.signs) {
      lines.push(`${sign.name}: ${sign.keywords.join(", ")}. ${sign.expression}.`);
    }
    for (const house of context.references.houses) {
      lines.push(`Casa ${house.id} (${house.priority === "primary" ? "principal" : "complementaria"}): ${house.focus}. ${house.lifeArea}.`);
    }
    return lines.join("\n");
  }

  lines.push("Posiciones relevantes de la carta natal:");
  if (!context.natal.timeKnown) {
    lines.push("Hora de nacimiento desconocida; no hay casas ni ángulos confirmados.");
  }
  if (!context.natal.placements.length) {
    lines.push("No hay posiciones personales confirmadas para este tema.");
  }

  for (const placement of context.natal.placements) {
    const { point, sign, house } = placement;
    lines.push(
      "",
      `Posición natal (${placement.priority === "primary" ? "energía principal" : "energía complementaria"}): ${point.name} en ${sign.name}${house ? ` (casa ${house.id})` : ""}.`,
      `Función general de ${point.name}: ${describeFunction(point)}.`,
      `Características generales de ${sign.name}: ${sign.keywords.join(", ")}. ${sign.expression}.`,
    );
    if (house) lines.push(`Significado general de la casa ${house.id}: ${house.lifeArea}.`);
    if (placement.reading) {
      lines.push(`Interpretación de ${point.name} en ${sign.name}:\n${placement.reading}.`);
    }
    if (placement.conjunctMidheaven) lines.push("  Conjunción confirmada con el Medio Cielo.");
    // Ejemplos ya probados; se ampliarán en el catálogo en otra etapa.
    if (point.id === "midheaven" && sign.id === "leo") {
      lines.push(
        "  Ejemplos posibles: actuación, artes, diseño, comunicación creativa o liderazgo de proyectos. Dar un sello propio a un proyecto o presentar tus ideas.",
      );
    }
  }

  return lines.join("\n");
}

export function buildReadingMessages(
  question: string,
  context: ReadingContext,
  noThink = false,
) {
  // Prueba controlada: aislar la lectura específica del Ascendente.
  const ascendant = context.natal?.placements.find(
    placement => placement.point.id === "ascendant",
  );
  const readingContext =
    context.topic.id === "identity" &&
    question === "¿Qué primera impresión podría dar al conocer gente nueva?" &&
    ascendant?.reading
      ? `Posición natal (energía principal): Ascendente en ${ascendant.sign.name}.\nInterpretación del Ascendente en ${ascendant.sign.name}:\n${ascendant.reading}`
      : formatReadingContext(context);

  return [
    {
      role: "system",
      content:
        "Eres una astróloga cercana. Usas la astrología como metáfora para explorar preguntas personales. Responde en español, directamente a la persona, en tres o cuatro frases breves. Prioriza las energías principales que respondan a la pregunta. Usa las complementarias solo si aportan algo pertinente. Si no hay energías principales confirmadas, apóyate en las complementarias disponibles. Ofrece un ejemplo concreto. Utiliza únicamente los datos proporcionados. Si faltan datos, acláralo.",
    },
    {
      role: "user",
      content: `CONTEXT:\n${readingContext}\nQUESTION: ${question}${noThink ? "\n/no_think" : ""}`,
    },
  ];
}
