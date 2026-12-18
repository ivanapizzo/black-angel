// En el catálogo astrológico agrupamos el Sol y la Luna con los planetas.
export type PlanetId =
  | "sun"
  | "moon"
  | "mercury"
  | "venus"
  | "mars"
  | "jupiter"
  | "saturn"
  | "uranus"
  | "neptune"
  | "pluto";

export type ChartPointId = PlanetId | "ascendant" | "midheaven";

export type SignId =
  | "aries"
  | "taurus"
  | "gemini"
  | "cancer"
  | "leo"
  | "virgo"
  | "libra"
  | "scorpio"
  | "sagittarius"
  | "capricorn"
  | "aquarius"
  | "pisces";

export type HouseId = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 | 10 | 11 | 12;

export type ChartPointDefinition = {
  name: string;
  keywords: string[];
  psychologicalFunction: string;
  questions: string[];
};

export type Planet = ChartPointDefinition;

export type Sign = {
  name: string;
  element: "fire" | "earth" | "air" | "water";
  modality: "cardinal" | "fixed" | "mutable";
  keywords: string[];
  expression: string;
};

export type House = {
  name: string;
  keywords: string[];
  lifeArea: string;
};

// Sin hora solo incluimos posiciones cuyo signo podamos confirmar.
// Si la Luna cambia de signo durante el día, por ejemplo, omitimos moon.
export type BirthChart =
  | {
      timeKnown: false;
      planets: Partial<Record<PlanetId, { sign: SignId; house?: never }>>;
      ascendant?: never;
      midheaven?: never;
      midheavenConjunctions?: never;
    }
  | {
      timeKnown: true;
      planets: Record<PlanetId, { sign: SignId; house: HouseId }>;
      ascendant: SignId;
      midheaven?: SignId;
      // Conjunciones confirmadas por el cálculo de la carta, incluso fuera de la casa 10.
      midheavenConjunctions?: PlanetId[];
    };

// Una pregunta general también puede hacerse sin datos de nacimiento.
export type ReadingContext = {
  chart: BirthChart | null;
};
