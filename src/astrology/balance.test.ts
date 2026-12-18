import { expect, it } from "vitest";
import { calculateBalance } from "./balance";

it("distributes a complete chart across elements and modalities", () => {
  const { total, elements, modalities } = calculateBalance({
    timeKnown: true,
    ascendant: "leo",
    planets: {
      sun: { sign: "cancer", house: 12 },
      moon: { sign: "taurus", house: 10 },
      mercury: { sign: "gemini", house: 11 },
      venus: { sign: "leo", house: 1 },
      mars: { sign: "libra", house: 3 },
      jupiter: { sign: "aries", house: 9 },
      saturn: { sign: "virgo", house: 2 },
      uranus: { sign: "pisces", house: 8 },
      neptune: { sign: "aquarius", house: 7 },
      pluto: { sign: "sagittarius", house: 5 },
    },
  });

  expect(total).toBe(12.5);
  expect(elements.points).toEqual({ fire: 4.5, earth: 3, air: 2.5, water: 2.5 });
  expect(elements.percentages).toEqual({ fire: 36, earth: 24, air: 20, water: 20 });
  expect(elements.dominant).toEqual(["fire"]);
  expect(modalities.points).toEqual({ cardinal: 4, fixed: 5.5, mutable: 3 });
  expect(modalities.percentages).toEqual({ cardinal: 32, fixed: 44, mutable: 24 });
  expect(modalities.dominant).toEqual(["fixed"]);
});

it("uses only confirmed positions when the birth time is unknown", () => {
  const balance = calculateBalance({
    timeKnown: false,
    planets: { sun: { sign: "aries" }, mars: { sign: "libra" } },
  });

  expect(balance.total).toBe(3);
  expect(balance.elements.percentages.fire).toBeCloseTo(66.67);
  expect(balance.elements.percentages.air).toBeCloseTo(33.33);
  expect(balance.modalities.percentages.cardinal).toBe(100);
});

it("keeps all tied leaders", () => {
  const balance = calculateBalance({
    timeKnown: false,
    planets: { sun: { sign: "leo" }, moon: { sign: "cancer" } },
  });

  expect(balance.elements.dominant).toEqual(["fire", "water"]);
  expect(balance.modalities.dominant).toEqual(["cardinal", "fixed"]);
});

it("returns zero percentages and no leaders without confirmed positions", () => {
  const balance = calculateBalance({ timeKnown: false, planets: {} });

  expect(balance.total).toBe(0);
  for (const group of [balance.elements, balance.modalities]) {
    expect(group.dominant).toEqual([]);
    expect(Object.values(group.percentages).every((value) => value === 0)).toBe(true);
  }
});
