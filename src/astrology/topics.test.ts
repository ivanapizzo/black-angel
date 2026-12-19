import { expect, it } from "vitest";
import { getHouses, getPlacements, getSigns } from "./topics";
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

it("keeps general questions free of personal placements", () => {
  expect(getPlacements("relationships", null)).toEqual([]);
});

it("uses confirmed signs without inferring an ascendant or houses", () => {
  expect(
    getPlacements("identity", {
      timeKnown: false,
      planets: { sun: { sign: "aries" } },
    }),
  ).toEqual([{ point: "sun", sign: "aries", priority: "complementary" }]);
});

it("uses the actual Venus sign and includes planets in houses 5 and 7", () => {
  expect(getPlacements("relationships", chart)).toEqual([
    { point: "venus", sign: "leo", house: 1, priority: "primary" },
    { point: "moon", sign: "taurus", house: 10, priority: "primary" },
    { point: "neptune", sign: "aquarius", house: 7, priority: "primary" },
    { point: "pluto", sign: "sagittarius", house: 5, priority: "primary" },
    { point: "ascendant", sign: "leo", priority: "complementary" },
    { point: "mars", sign: "libra", house: 3, priority: "complementary" },
  ]);
});

it("counts the Moon in house 10 only once for family", () => {
  const points = getPlacements("family", chart).map(({ point }) => point);
  expect(points).toEqual(["moon", "saturn"]);
});

it("only includes the Midheaven when provided", () => {
  expect(
    getPlacements("career", chart).some((p) => p.point === "midheaven"),
  ).toBe(false);
  expect(
    getPlacements("career", { ...chart, midheaven: "taurus" }),
  ).toContainEqual({ point: "midheaven", sign: "taurus", priority: "primary" });
});

it("uses the actual rising sign for identity and only adds house 1 occupants", () => {
  expect(getSigns("identity", chart)).toEqual(["leo"]);
  expect(getSigns("identity", { timeKnown: false, planets: {} })).toEqual([]);
  expect(getPlacements("identity", chart).map((p) => p.point)).toEqual([
    "ascendant",
    "venus",
    "sun",
  ]);
});

it("keeps water signs symbolic and omits Neptune even in house 12", () => {
  const reading = getPlacements("emotions", {
    ...chart,
    planets: { ...chart.planets, neptune: { sign: "cancer", house: 12 } },
  });
  expect(getSigns("emotions", null)).toEqual(["cancer", "scorpio", "pisces"]);
  expect(reading.map((p) => p.point)).toEqual(["moon", "sun", "uranus"]);
});

it("uses house 3 for communication without selecting house 9 or every Virgo planet", () => {
  expect(getSigns("communication", chart)).toEqual(["gemini", "virgo"]);
  expect(getPlacements("communication", chart).map((p) => p.point)).toEqual([
    "mercury",
    "mars",
  ]);
});

it("includes confirmed Midheaven conjunctions outside house 10 without duplicates", () => {
  const reading = getPlacements("career", {
    ...chart,
    midheaven: "taurus",
    midheavenConjunctions: ["jupiter", "moon"],
  });
  expect(reading.map((p) => p.point)).toEqual([
    "midheaven",
    "moon",
    "jupiter",
    "sun",
    "venus",
  ]);
});

it("prioritizes the Ascendant and house 1 occupants over the complementary Sun", () => {
  expect(getPlacements("identity", chart).map(({ point, priority }) => [point, priority])).toEqual([
    ["ascendant", "primary"],
    ["venus", "primary"],
    ["sun", "complementary"],
  ]);
});

it("uses the highest priority without repeating a planet", () => {
  const reading = getPlacements("identity", {
    ...chart, planets: { ...chart.planets, sun: { sign: "cancer", house: 1 } },
  });
  expect(reading.filter(p => p.point === "sun")).toEqual([
    { point: "sun", sign: "cancer", house: 1, priority: "primary" },
  ]);
});

it("includes Pluto for sexuality only when a relevant house brings it in", () => {
  expect(getPlacements("sexuality", chart).map(p => p.point)).toEqual([
    "mars", "venus", "uranus", "ascendant",
  ]);
  const reading = getPlacements("sexuality", {
    ...chart, planets: { ...chart.planets, pluto: { sign: "sagittarius", house: 8 } },
  });
  expect(reading).toContainEqual({ point: "pluto", sign: "sagittarius", house: 8, priority: "primary" });
});

it("includes the actual Sun house as complementary for career, not by default", () => {
  expect(getHouses("career", chart).complementaryHouses[12]).toBe("Casa natal del Sol");
  expect(getHouses("career", null).complementaryHouses).toEqual({ 1: "Personalidad" });
  const reading = getPlacements("career", {
    ...chart, planets: { ...chart.planets, mercury: { sign: "gemini", house: 12 } },
  });
  expect(reading).toContainEqual({ point: "mercury", sign: "gemini", house: 12, priority: "complementary" });
});

it("only adds Scorpio to relationship references if a relevant position has that sign", () => {
  expect(getSigns("relationships", chart)).toEqual(["libra"]);
  expect(getSigns("relationships", { ...chart, ascendant: "scorpio" })).toEqual(["libra", "scorpio"]);
});

it("does not invent occupants of empty houses", () => {
  const reading = getPlacements("communication", {
    ...chart, planets: { ...chart.planets, mars: { sign: "libra", house: 2 } },
  });
  expect(reading.map(p => p.point)).toEqual(["mercury"]);
});
