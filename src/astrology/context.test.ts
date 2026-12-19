import { expect, it } from "vitest";
import { ascendantBySign } from "./ascendant";
import { buildReadingContext } from "./context";
import type { BirthChart } from "./types";

const chart = {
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
} satisfies BirthChart;

it("provides general references without inventing personal placements", () => {
  const { references, natal } = buildReadingContext("relationships", null);
  expect(natal).toBeNull();
  expect(references.points.map(p => p.id)).toEqual(["venus", "moon", "ascendant", "mars"]);
  expect(references.signs.map(s => s.id)).toEqual(["libra"]);
  expect(references.houses).toContainEqual(
    expect.objectContaining({ id: 7, focus: "Pareja y acuerdos" }),
  );
});

it("keeps the actual sign and house and includes relevant house occupants", () => {
  const { natal } = buildReadingContext("relationships", chart);
  expect(natal?.placements[0]).toMatchObject({
    point: { id: "venus", psychologicalFunction: expect.any(String) },
    sign: { id: "leo", expression: expect.any(String) },
    house: { id: 1, lifeArea: expect.any(String) },
  });
  expect(natal?.placements.map(p => p.point.id)).toEqual([
    "venus", "moon", "neptune", "pluto", "ascendant", "mars",
  ]);
});

it("uses only confirmed positions without a birth time", () => {
  const { natal } = buildReadingContext("identity", {
    timeKnown: false,
    planets: { sun: { sign: "cancer" } },
  });
  expect(natal).toMatchObject({
    timeKnown: false,
    placements: [{ point: { id: "sun" }, sign: { id: "cancer" }, house: null }],
  });
});

it("selects the specific ascendant reading", () => {
  const { natal } = buildReadingContext("identity", chart);
  const rising = natal?.placements.find(p => p.point.id === "ascendant");
  expect(rising).toMatchObject({ sign: { id: "leo" }, reading: ascendantBySign.leo });
});

it("preserves confirmed Midheaven conjunctions for career", () => {
  const { natal } = buildReadingContext("career", {
    ...chart, midheaven: "taurus", midheavenConjunctions: ["jupiter"],
  });
  expect(natal?.placements[0]).toMatchObject({
    point: { id: "midheaven" }, sign: { id: "taurus" },
  });
  const jupiter = natal?.placements.find(p => p.point.id === "jupiter");
  expect(jupiter).toMatchObject({ house: { id: 9 }, conjunctMidheaven: true });
});

it("exposes the same priorities to the prompt, including optional complementary houses", () => {
  const { references, natal } = buildReadingContext("career", {
    ...chart, midheaven: "taurus",
  });
  expect(references.houses.find(h => h.id === 10)?.priority).toBe("primary");
  expect(references.houses.find(h => h.id === 1)?.priority).toBe("complementary");
  expect(references.houses.find(h => h.id === 12)?.priority).toBe("complementary");
  expect(natal?.placements.find(p => p.point.id === "midheaven")?.priority).toBe("primary");
  expect(natal?.placements.find(p => p.point.id === "sun")?.priority).toBe("complementary");
});
