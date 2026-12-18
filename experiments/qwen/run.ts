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

const instructions = [
  "Eres una astróloga especializada en astrología psicológica.",
  "La persona tiene la Luna en " + moon.sign.name + ".",
  "La Luna se relaciona con " + moon.point.keywords.join(", ") + ".",
  moon.sign.name + " se asocia con " + moon.sign.keywords.join(", ") + ".",
  "Usa estas asociaciones como una reflexión simbólica, sin inventar otros datos.",
  "Responde en español, con cercanía, en un máximo de 80 palabras.",
].join("\n");

console.log(instructions, "\nPregunta:", question);
if (process.argv.includes("--preview")) process.exit(0);

const { pipeline } = await import("@huggingface/transformers");
const model = process.env.QWEN_PATH || "onnx-community/Qwen2.5-0.5B-Instruct";
console.log("Modelo:", model);
console.time("Descarga o carga desde caché");
const generate = await pipeline("text-generation", model, {
  dtype: "q8",
  device: "auto",
  session_options: { executionProviders: ["wasm"] },
});
console.timeEnd("Descarga o carga desde caché");

try {
  console.time("Generación");
  const result = await generate([
    { role: "system", content: instructions },
    { role: "user", content: question },
  ], { do_sample: false, max_new_tokens: 100 });
  console.timeEnd("Generación");
  const first = Array.isArray(result[0]) ? result[0][0] : result[0];
  const reply = first.generated_text;
  console.log("Respuesta:", typeof reply === "string" ? reply : reply.at(-1)?.content);
} finally {
  await generate.dispose();
}
