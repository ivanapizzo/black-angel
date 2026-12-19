import { ascendant, ascendantBySign } from "./ascendant";
import { houses } from "./houses";
import { planets } from "./planets";
import { signs } from "./signs";
import { getHouses, getPlacements, getSigns, topics, type PlacementPriority, type TopicId } from "./topics";
import type { BirthChart, ChartPointId, HouseId } from "./types";

function describePoint(id: ChartPointId) {
  if (id === "ascendant") return { id, ...ascendant };
  if (id === "midheaven") return { id, name: "Medio Cielo" };
  return { id, ...planets[id] };
}

export function buildReadingContext(
  topicId: TopicId,
  chart: BirthChart | null,
) {
  const topic = topics[topicId];
  const placements = getPlacements(topicId, chart);
  const { primaryHouses, complementaryHouses } = getHouses(topicId, chart);
  const complementaryPoints: ChartPointId[] =
    "complementaryPoints" in topic ? topic.complementaryPoints : [];

  function describeHouses(
    definitions: Partial<Record<HouseId, string>>,
    priority: PlacementPriority,
  ) {
    return Object.entries(definitions).map(([key, focus]) => {
      const id = Number(key) as HouseId;
      return { id, ...houses[id], focus, priority };
    });
  }

  // Las referencias del tema también sirven para preguntas sin carta natal.
  const references = {
    points: [
      ...topic.primaryPoints.map(id => ({ ...describePoint(id), priority: "primary" as const })),
      ...complementaryPoints.map(id => ({ ...describePoint(id), priority: "complementary" as const })),
    ],
    signs: getSigns(topicId, chart).map((id) => ({ id, ...signs[id] })),
    houses: [
      ...describeHouses(primaryHouses, "primary"),
      ...describeHouses(complementaryHouses, "complementary"),
    ],
  };

  const personalPlacements = placements.map(({ point, sign, house, priority }) => ({
    priority,
    point: describePoint(point),
    sign: { id: sign, ...signs[sign] },
    house: house ? { id: house, ...houses[house] } : null,
    ...(point === "ascendant" && { reading: ascendantBySign[sign] }),
    ...(chart?.timeKnown &&
      point !== "midheaven" &&
      point !== "ascendant" &&
      chart.midheavenConjunctions?.includes(point) && {
        conjunctMidheaven: true,
      }),
  }));

  return {
    topic: { id: topicId, name: topic.name },
    references,
    natal: chart
      ? { timeKnown: chart.timeKnown, placements: personalPlacements }
      : null,
  };
}

export type ReadingContext = ReturnType<typeof buildReadingContext>;
