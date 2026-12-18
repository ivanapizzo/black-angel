import type { BirthChart, ChartPointId, HouseId, PlanetId, SignId } from "./types";

type TopicPoint = ChartPointId | "midheaven";

type Topic = {
  name: string;
  questions: string[];
  points: TopicPoint[];
  houses: Partial<Record<HouseId, string>>;
  symbolicSigns: SignId[];
};

// Los signos son referencias simbólicas. Las posiciones personales salen de la carta.
export const topics = {
  relationships: {
    name: "Amor y vínculos",
    questions: ["¿Cómo demuestro afecto?", "¿Qué busco en una pareja?"],
    points: ["venus", "moon"],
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
    questions: ["¿Cómo me ven los demás?", "¿Cómo afirmo lo que quiero?"],
    points: ["sun", "ascendant", "mars"],
    houses: { 1: "Presencia y forma de presentarse ante el mundo" },
    symbolicSigns: [],
  },
  emotions: {
    name: "Emociones",
    questions: ["¿Qué me da seguridad?", "¿Qué emociones me cuesta reconocer?"],
    points: ["moon", "neptune"],
    houses: { 4: "Refugio y pertenencia", 12: "Vida interior y emociones inconscientes" },
    symbolicSigns: ["cancer", "pisces"],
  },
  communication: {
    name: "Comunicación",
    questions: ["¿Cómo expreso mis ideas?", "¿Cómo formo mis propias creencias?"],
    points: ["mercury"],
    houses: { 3: "Comunicación cotidiana y aprendizaje", 9: "Filosofía y creencias" },
    symbolicSigns: ["gemini"],
  },
  career: {
    name: "Vocación y trabajo",
    questions: ["¿Qué me motiva profesionalmente?", "¿Qué rutina laboral me favorece?"],
    points: ["midheaven", "saturn", "sun"],
    houses: { 10: "Vocación y trayectoria profesional", 6: "Trabajo cotidiano y hábitos" },
    symbolicSigns: [],
  },
  family: {
    name: "Familia",
    questions: ["¿Qué aprendí sobre el cuidado en casa?", "¿Qué espera mi familia de mí?"],
    points: ["moon", "saturn"],
    houses: {
      4: "Raíces, hogar y experiencias de cuidado",
      10: "Figuras de autoridad y expectativas familiares",
    },
    symbolicSigns: [],
  },
} satisfies Record<string, Topic>;

export type TopicId = keyof typeof topics;

// Una consulta general conserva el tema, pero no aporta posiciones personales.
export function getTopicPlacements(topicId: TopicId, chart: BirthChart | null) {
  if (!chart) return [];

  const topic: Topic = topics[topicId];
  const placements: { point: TopicPoint; sign: SignId; house?: HouseId }[] = [];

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
      if (topic.houses[position.house] && !topic.points.includes(point)) {
        placements.push({ point, ...position });
      }
    }
  }

  return placements;
}
