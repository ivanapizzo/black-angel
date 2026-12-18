import type {
  BirthChart,
  ChartPointId,
  HouseId,
  PlanetId,
  SignId,
} from "./types";

type Topic = {
  name: string;
  questions: string[];
  points: ChartPointId[];
  houses: Partial<Record<HouseId, string>>;
  symbolicSigns: SignId[];
};

// Los signos son referencias simbólicas. Las posiciones personales salen de la carta.
export const topics = {
  relationships: {
    name: "Amor y vínculos",
    questions: ["¿Cómo demuestro afecto?", "¿Qué busco en una pareja?"],
    points: ["venus", "mars", "moon"],
    houses: { 7: "Pareja y acuerdos", 5: "Romance y enamoramiento" },
    symbolicSigns: ["libra"],
  },
  sexuality: {
    name: "Sexualidad y deseo",
    questions: ["¿Qué despierta mi deseo?", "¿Cómo vivo la intimidad?"],
    points: ["mars", "venus", "pluto"],
    houses: { 8: "Intimidad, confianza y vulnerabilidad" },
    symbolicSigns: ["scorpio"],
  },
  identity: {
    name: "Personalidad e identidad",
    questions: ["¿Cómo me ven los demás?", "¿Qué rasgos me identifican?"],
    points: ["sun", "ascendant"],
    houses: { 1: "Presencia y forma de presentarse ante el mundo" },
    symbolicSigns: [],
  },
  emotions: {
    name: "Emociones",
    questions: ["¿Qué me da seguridad?", "¿Qué emociones me cuesta reconocer?"],
    points: ["moon"],
    houses: {
      4: "Refugio y pertenencia",
      8: "profundidad e intimidad, luz y sombra, sexo",
      12: "Vida interior y emociones inconscientes",
    },
    symbolicSigns: ["cancer", "scorpio", "pisces"],
  },
  communication: {
    name: "Comunicación",
    questions: ["¿Cómo expreso mis ideas?", "¿Cómo escucho a los demás?"],
    points: ["mercury"],
    houses: { 3: "Comunicación cotidiana y aprendizaje" },
    symbolicSigns: ["gemini", "virgo"],
  },
  career: {
    name: "Vocación y trabajo",
    questions: [
      "¿Qué me motiva profesionalmente?",
      "¿Qué rutina laboral me favorece?",
    ],
    points: ["midheaven", "sun", "ascendant", "saturn"],
    houses: {
      10: "Vocación y trayectoria profesional",
      6: "Trabajo cotidiano y hábitos",
      1: "Personalidad",
    },
    symbolicSigns: [],
  },
  family: {
    name: "Familia",
    questions: [
      "¿Qué aprendí sobre el cuidado en casa?",
      "¿Qué espera mi familia de mí?",
    ],
    points: ["moon", "saturn"],
    houses: {
      4: "Raíces, hogar y experiencias de cuidado",
      10: "Figuras de autoridad y expectativas familiares",
    },
    symbolicSigns: ["cancer", "taurus"],
  },
} satisfies Record<string, Topic>;

export type TopicId = keyof typeof topics;

// En identidad, el signo asociado depende del ascendente real de la persona.
export function getTopicSigns(
  topicId: TopicId,
  chart: BirthChart | null,
): SignId[] {
  if (topicId === "identity" && chart?.timeKnown) return [chart.ascendant];
  return topics[topicId].symbolicSigns;
}
export function getTopicPlacements(topicId: TopicId, chart: BirthChart | null) {
  if (!chart) return [];

  const topic: Topic = topics[topicId];
  const placements: { point: ChartPointId; sign: SignId; house?: HouseId }[] =
    [];

  for (const point of topic.points) {
    if (point === "ascendant" || point === "midheaven") {
      const sign = chart[point];
      if (chart.timeKnown && sign) placements.push({ point, sign });
    } else {
      const position = chart.planets[point];
      if (position) placements.push({ point, ...position });
    }
  }

  // También importa qué planetas ocupan las casas del tema.
  if (chart.timeKnown) {
    for (const [id, position] of Object.entries(chart.planets)) {
      const point = id as PlanetId;
      if (topic.points.includes(point)) continue;
      if (topicId === "emotions" && point === "neptune") continue;

      const onMidheaven =
        topicId === "career" && chart.midheavenConjunctions?.includes(point);
      if (topic.houses[position.house] || onMidheaven) {
        placements.push({ point, ...position });
      }
    }
  }

  return placements;
}
