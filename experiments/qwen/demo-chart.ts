import type { BirthChart } from "../../src/astrology/types";

// Carta ficticia: conserva Luna en Tauro y Medio Cielo en Leo de las pruebas.
// Las casas son simuladas para un Ascendente en Escorpio; no se calculan grados.
export const demoChart = {
  timeKnown: true,
  ascendant: "scorpio",
  midheaven: "leo",
  planets: {
    sun: { sign: "cancer", house: 9 },
    moon: { sign: "taurus", house: 7 },
    mercury: { sign: "gemini", house: 8 },
    venus: { sign: "leo", house: 10 },
    mars: { sign: "libra", house: 12 },
    jupiter: { sign: "aries", house: 6 },
    saturn: { sign: "virgo", house: 11 },
    uranus: { sign: "pisces", house: 5 },
    neptune: { sign: "aquarius", house: 4 },
    pluto: { sign: "sagittarius", house: 2 },
  },
} satisfies BirthChart;
