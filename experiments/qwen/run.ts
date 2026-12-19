import { buildMessages } from "./prompt";
import { ensureWeights, modelId } from "./download";
import { buildReadingContext } from "../../src/astrology/context";

// Caso fijo para evaluar solo la redacción, sin clasificar la pregunta.
const context = buildReadingContext("emotions", {
  timeKnown: false,
  planets: { moon: { sign: "taurus" } },
});
const moon = context.natal?.placements.find(p => p.point.id === "moon");
if (!moon || !("keywords" in moon.point)) throw new Error("Falta la Luna de prueba");

const question = process.argv.slice(2).filter(arg => arg !== "--preview").join(" ").trim()
  || "¿Cómo puedo entender mejor mi tristeza?";

const messages = buildMessages(question, moon.sign, moon.point.keywords);
for (const { role, content } of messages) console.log(role, "\n" + content);
if (process.argv.includes("--preview")) process.exit(0);

const { pipeline, env } = await import("@huggingface/transformers");
const model = process.env.QWEN_PATH || modelId;
console.log("Modelo:", model);
if (model === modelId) await ensureWeights(env.cacheDir);
console.log("Cargando el modelo en memoria…");
console.time("Carga");
const generate = await pipeline("text-generation", model, {
  dtype: "q8",
  device: "auto",
  session_options: { executionProviders: ["wasm"] },
});
console.timeEnd("Carga");

try {
  console.log("Generando la respuesta…");
  console.time("Generación");
  const result = await generate(messages, { do_sample: false, max_new_tokens: 100 });
  console.timeEnd("Generación");
  const first = Array.isArray(result[0]) ? result[0][0] : result[0];
  const reply = first.generated_text;
  console.log("Respuesta:", typeof reply === "string" ? reply : reply.at(-1)?.content);
} finally {
  await generate.dispose();
}
