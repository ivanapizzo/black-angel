import { ascendant, ascendantBySign } from "./ascendant";
import { houses } from "./houses";
import { planets } from "./planets";
import { signs } from "./signs";
import { getPlacements, getSigns, topics, type TopicId } from "./topics";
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

  // Las referencias del tema también sirven para preguntas sin carta natal.
  const references = {
    points: topic.points.map(describePoint),
    signs: getSigns(topicId, chart).map((id) => ({ id, ...signs[id] })),
    houses: Object.entries(topic.houses).map(([key, focus]) => {
      const id = Number(key) as HouseId;
      return { id, ...houses[id], focus };
    }),
  };

  const personalPlacements = placements.map(({ point, sign, house }) => ({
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
