import { signs } from "./signs";
import type { BirthChart, PlanetId, Sign, SignId } from "./types";

type BalancePoint = PlanetId | "ascendant";

// Criterio inicial de Black Angel. Cada posición aporta su peso a ambos repartos.
const weights = {
  sun: 2,
  moon: 2,
  ascendant: 2,
  mercury: 1,
  venus: 1,
  mars: 1,
  jupiter: 1,
  saturn: 1,
  uranus: 0.5,
  neptune: 0.5,
  pluto: 0.5,
} satisfies Record<BalancePoint, number>;

function summarize<Key extends string>(points: Record<Key, number>, total: number) {
  const keys = Object.keys(points) as Key[];
  const highest = Math.max(...keys.map((key) => points[key]));
  const percentages = {} as Record<Key, number>;

  for (const key of keys) {
    percentages[key] = total ? (points[key] * 100) / total : 0;
  }

  return {
    points,
    percentages,
    dominant: keys.filter((key) => highest > 0 && points[key] === highest),
  };
}

export function calculateBalance(chart: BirthChart) {
  const elements: Record<Sign["element"], number> = {
    fire: 0, earth: 0, air: 0, water: 0,
  };
  const modalities: Record<Sign["modality"], number> = {
    cardinal: 0, fixed: 0, mutable: 0,
  };
  let total = 0;

  function add(sign: SignId, weight: number) {
    const { element, modality } = signs[sign];
    elements[element] += weight;
    modalities[modality] += weight;
    total += weight;
  }

  for (const point of Object.keys(weights) as BalancePoint[]) {
    if (point === "ascendant") {
      if (chart.timeKnown) add(chart.ascendant, weights.ascendant);
    } else {
      const position = chart.planets[point];
      if (position) add(position.sign, weights[point]);
    }
  }

  return {
    total,
    elements: summarize(elements, total),
    modalities: summarize(modalities, total),
  };
}
