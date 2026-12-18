import { expect, it } from "vitest";
import { getTopicPlacements } from "./topics";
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
  expect(getTopicPlacements("relationships", null)).toEqual([]);
});

it("uses confirmed signs without inferring an ascendant or houses", () => {
  expect(getTopicPlacements("identity", {
    timeKnown: false,
    planets: { sun: { sign: "aries" } },
  })).toEqual([{ point: "sun", sign: "aries" }]);
});

it("uses the actual Venus sign and includes planets in houses 5 and 7", () => {
  expect(getTopicPlacements("relationships", chart)).toEqual([
    { point: "venus", sign: "leo", house: 1 },
    { point: "moon", sign: "taurus", house: 10 },
    { point: "neptune", sign: "aquarius", house: 7 },
    { point: "pluto", sign: "sagittarius", house: 5 },
  ]);
});

it("counts the Moon in house 10 only once for family", () => {
  const points = getTopicPlacements("family", chart).map(({ point }) => point);
  expect(points).toEqual(["moon", "saturn"]);
});

it("only includes the Midheaven when provided", () => {
  expect(getTopicPlacements("career", chart).some(p => p.point === "midheaven")).toBe(false);
  expect(getTopicPlacements("career", { ...chart, midheaven: "taurus" }))
    .toContainEqual({ point: "midheaven", sign: "taurus" });
});
