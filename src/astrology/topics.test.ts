import { expect, it } from "vitest";
import { getPlacements, getSigns } from "./topics";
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
  ).toEqual([{ point: "sun", sign: "aries" }]);
});

it("uses the actual Venus sign and includes planets in houses 5 and 7", () => {
  expect(getPlacements("relationships", chart)).toEqual([
    { point: "venus", sign: "leo", house: 1 },
    { point: "mars", sign: "libra", house: 3 },
    { point: "moon", sign: "taurus", house: 10 },
    { point: "neptune", sign: "aquarius", house: 7 },
    { point: "pluto", sign: "sagittarius", house: 5 },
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
  ).toContainEqual({ point: "midheaven", sign: "taurus" });
});

it("uses the actual rising sign for identity and only adds house 1 occupants", () => {
  expect(getSigns("identity", chart)).toEqual(["leo"]);
  expect(getSigns("identity", { timeKnown: false, planets: {} })).toEqual([]);
  expect(getPlacements("identity", chart).map((p) => p.point)).toEqual([
    "sun",
    "ascendant",
    "venus",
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
    "sun",
    "ascendant",
    "saturn",
    "moon",
    "venus",
    "jupiter",
  ]);
});
