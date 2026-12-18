import type { House, HouseId } from "./types";

// En qué ámbito de la vida se manifiesta.
export const houses = {
  1: {
    name: "Casa I",
    keywords: ["presencia", "cuerpo", "iniciativa"],
    lifeArea: "La forma de presentarse ante los demás y abordar situaciones nuevas.",
  },
  2: {
    name: "Casa II",
    keywords: ["recursos propios", "dinero", "valor personal"],
    lifeArea: "La relación con lo que se posee, las capacidades propias y el sustento material.",
  },
  3: {
    name: "Casa III",
    keywords: ["comunicación", "aprendizaje", "entorno cercano"],
    lifeArea: "Los intercambios cotidianos, la relación con hermanos y vecinos y el aprendizaje inicial.",
  },
  4: {
    name: "Casa IV",
    keywords: ["hogar", "raíces", "familia"],
    lifeArea: "La vida privada, la historia familiar y la construcción de un lugar de pertenencia.",
  },
  5: {
    name: "Casa V",
    keywords: ["juego", "creación", "romance", "hijos"],
    lifeArea: "El disfrute de crear, jugar, enamorarse y compartir la propia expresión con otros.",
  },
  6: {
    name: "Casa VI",
    keywords: ["hábitos", "trabajo cotidiano", "cuidado corporal"],
    lifeArea: "La organización de las rutinas, las tareas diarias y el cuidado del cuerpo.",
  },
  7: {
    name: "Casa VII",
    keywords: ["pareja", "sociedades", "acuerdos"],
    lifeArea: "Los vínculos de a dos y la negociación de compromisos, diferencias y expectativas.",
  },
  8: {
    name: "Casa VIII",
    keywords: ["intimidad", "recursos compartidos", "pérdidas"],
    lifeArea: "La experiencia de compartir recursos y vulnerabilidades, y atravesar pérdidas y cambios.",
  },
  9: {
    name: "Casa IX",
    keywords: ["creencias", "estudios superiores", "viajes"],
    lifeArea: "La construcción de una visión del mundo a través del estudio y el contacto con otras culturas.",
  },
  10: {
    name: "Casa X",
    keywords: ["vocación", "profesión", "vida pública"],
    lifeArea: "La trayectoria profesional, la relación con la autoridad y el lugar que se busca ocupar en la sociedad.",
  },
  11: {
    name: "Casa XI",
    keywords: ["amistades", "grupos", "proyectos"],
    lifeArea: "La participación en redes de amistad y en proyectos colectivos de futuro.",
  },
  12: {
    name: "Casa XII",
    keywords: ["retiro", "inconsciente", "vida interior"],
    lifeArea: "Los momentos de soledad y recogimiento y los patrones que cuesta reconocer en uno mismo.",
  },
} satisfies Record<HouseId, House>;
