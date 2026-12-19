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
  primaryPoints: ChartPointId[];
  complementaryPoints?: ChartPointId[];
  primaryHouses: Partial<Record<HouseId, string>>;
  complementaryHouses?: Partial<Record<HouseId, string>>;
  symbolicSigns: SignId[];
};

// Los signos son referencias simbólicas. Las posiciones personales salen de la carta.
export const topics = {
  relationships: {
    name: "Amor y vínculos",
    questions: ["¿Cómo demuestro afecto?", "¿Qué busco en una pareja?"],
    primaryPoints: ["venus", "moon"],
    complementaryPoints: ["ascendant", "mars"],
    primaryHouses: { 7: "Pareja y acuerdos", 5: "Romance y enamoramiento" },
    symbolicSigns: ["libra"],
  },
  sexuality: {
    name: "Sexualidad y deseo",
    questions: ["¿Qué despierta mi deseo?", "¿Cómo vivo la intimidad?"],
    primaryPoints: ["mars", "venus"],
    complementaryPoints: ["ascendant"],
    primaryHouses: { 8: "Intimidad, confianza y vulnerabilidad" },
    symbolicSigns: ["scorpio"],
  },
  identity: {
    name: "Personalidad e identidad",
    questions: ["¿Cómo me ven los demás?", "¿Qué rasgos me identifican?"],
    primaryPoints: ["ascendant"],
    complementaryPoints: ["sun"],
    primaryHouses: { 1: "Presencia y forma de presentarse ante el mundo" },
    symbolicSigns: [],
  },
  emotions: {
    name: "Emociones",
    questions: ["¿Qué me da seguridad?", "¿Qué emociones me cuesta reconocer?"],
    primaryPoints: ["moon"],
    primaryHouses: {
      4: "Refugio y pertenencia",
      8: "profundidad e intimidad, luz y sombra, sexo",
      12: "Vida interior y emociones inconscientes",
    },
    symbolicSigns: ["cancer", "scorpio", "pisces"],
  },
  communication: {
    name: "Comunicación",
    questions: ["¿Cómo expreso mis ideas?", "¿Cómo escucho a los demás?"],
    primaryPoints: ["mercury"],
    primaryHouses: { 3: "Comunicación cotidiana y aprendizaje" },
    symbolicSigns: ["gemini", "virgo"],
  },
  career: {
    name: "Vocación y trabajo",
    questions: [
      "¿Qué me motiva profesionalmente?",
      "¿Qué rutina laboral me favorece?",
    ],
    primaryPoints: ["midheaven"],
    complementaryPoints: ["sun"],
    primaryHouses: {
      10: "Vocación y trayectoria profesional",
      6: "Trabajo cotidiano y hábitos",
    },
    complementaryHouses: { 1: "Personalidad" },
    symbolicSigns: [],
  },
  family: {
    name: "Familia",
    questions: [
      "¿Qué aprendí sobre el cuidado en casa?",
      "¿Qué espera mi familia de mí?",
    ],
    primaryPoints: ["moon", "saturn"],
    primaryHouses: {
      4: "Raíces, hogar y experiencias de cuidado",
    },
    complementaryHouses: { 10: "Figuras de autoridad y expectativas familiares" },
    symbolicSigns: ["cancer", "taurus"],
  },
} satisfies Record<string, Topic>;

export type TopicId = keyof typeof topics;

export type PlacementPriority = "primary" | "complementary";

export function getHouses(topicId: TopicId, chart: BirthChart | null) {
  const topic: Topic = topics[topicId];
  const primaryHouses = topic.primaryHouses;
  const complementaryHouses = { ...topic.complementaryHouses };

  // En carrera también puede aportar información la casa real del Sol.
  if (topicId === "career" && chart?.timeKnown) {
    const sunHouse = chart.planets.sun.house;
    if (!primaryHouses[sunHouse] && !complementaryHouses[sunHouse]) {
      complementaryHouses[sunHouse] = "Casa natal del Sol";
    }
  }

  return { primaryHouses, complementaryHouses };
}

// Los signos simbólicos no sustituyen posiciones reales de la carta.
export function getSigns(topicId: TopicId, chart: BirthChart | null): SignId[] {
  if (topicId === "identity" && chart?.timeKnown) return [chart.ascendant];
  const symbolicSigns: SignId[] = [...topics[topicId].symbolicSigns];
  if (topicId === "relationships" && getPlacements(topicId, chart).some(p => p.sign === "scorpio")) {
    symbolicSigns.push("scorpio");
  }
  return symbolicSigns;
}

export function getPlacements(topicId: TopicId, chart: BirthChart | null) {
  if (!chart) return [];

  const topic: Topic = topics[topicId];
  const { primaryHouses, complementaryHouses } = getHouses(topicId, chart);
  const placements: {
    point: ChartPointId;
    sign: SignId;
    house?: HouseId;
    priority: PlacementPriority;
  }[] = [];

  function add(point: ChartPointId, priority: PlacementPriority) {
    if (!chart || placements.some(p => p.point === point)) return;

    if (point === "ascendant" || point === "midheaven") {
      const sign = chart[point];
      if (chart.timeKnown && sign) placements.push({ point, sign, priority });
    } else {
      const position = chart.planets[point];
      if (position) placements.push({ point, ...position, priority });
    }
  }

  function addHouseOccupants(houses: Partial<Record<HouseId, string>>, priority: PlacementPriority) {
    if (!chart?.timeKnown) return;

    for (const [id, position] of Object.entries(chart.planets)) {
      const point = id as PlanetId;
      if (topicId === "emotions" && point === "neptune") continue;
      const onMidheaven =
        priority === "primary" &&
        topicId === "career" &&
        chart.midheavenConjunctions?.includes(point);

      if (houses[position.house] || onMidheaven) add(point, priority);
    }
  }

  // Si una posición pertenece a ambos grupos, prevalece la prioridad principal.
  for (const point of topic.primaryPoints) add(point, "primary");
  addHouseOccupants(primaryHouses, "primary");

  for (const point of topic.complementaryPoints ?? []) add(point, "complementary");
  addHouseOccupants(complementaryHouses, "complementary");

  return placements;
}
