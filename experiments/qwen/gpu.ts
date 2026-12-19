import { buildReadingContext } from "../../src/astrology/context";
import { demoChart } from "./demo-chart";
import { buildReadingMessages } from "./prompt";

const element = <T extends HTMLElement>(id: string) =>
  document.getElementById(id) as T;
const source = element<HTMLSelectElement>("source");
const files = element<HTMLInputElement>("files");
const question = element<HTMLSelectElement>("question");
const run = element<HTMLButtonElement>("run");
const status = element("status");
const result = element("result");

let available = false;
let supportsFP16 = false;

const isQwen3 = () => source.value.startsWith("qwen3-");
const isLocal = () =>
  source.value === "q8" || source.value === "qwen3-local-q4f16";
function messages() {
  const selectedTopic = question.selectedOptions[0]?.closest("optgroup")?.dataset.topic;
  const topicId =
    selectedTopic === "career" || selectedTopic === "identity"
      ? selectedTopic
      : "emotions";
  const context = buildReadingContext(topicId, demoChart);
  return buildReadingMessages(question.value, context, isQwen3());
}

function preview() {
  element("preview").textContent = messages()
    .map((m) => m.role + "\n" + m.content)
    .join("\n\n");
}

function update() {
  const local = isLocal();
  element("local").hidden = !local;
  const requiresFP16 = isQwen3() && !supportsFP16;
  run.disabled = !available || requiresFP16 || (local && !files.files?.length);
  run.textContent = available && requiresFP16
    ? "WebGPU no admite FP16"
    : local
      ? "Probar en WebGPU"
      : `Cargar ${isQwen3() ? "q4f16" : "q4"} y probar en WebGPU`;
}

async function checkGPU() {
  const gpu = (
    navigator as Navigator & {
      gpu?: {
        requestAdapter(): Promise<{
          features: { has(feature: string): boolean };
        } | null>;
      };
    }
  ).gpu;
  try {
    const adapter = await gpu?.requestAdapter();
    available = Boolean(adapter);
    supportsFP16 = adapter?.features.has("shader-f16") ?? false;
    element("gpu").textContent = available
      ? "WebGPU disponible. El modelo todavía no se cargó."
      : "WebGPU no está disponible. Probá Chrome con aceleración gráfica en localhost.";
  } catch (error) {
    element("gpu").textContent = "No se pudo iniciar WebGPU. " + String(error);
  }
  update();
}

async function loadModel() {
  const { env, pipeline } = await import("@huggingface/transformers");
  const local = isLocal();
  const qwen3 = isQwen3();
  const dtype = qwen3 ? "q4f16" : source.value === "q8" ? "q8" : "q4";
  const model = qwen3
    ? "onnx-community/Qwen3-0.6B-ONNX"
    : "onnx-community/Qwen2.5-0.5B-Instruct";

  console.log(
    "Modelo seleccionado:", model, dtype, local ? "local" : "Hugging Face",
  );
  env.allowLocalModels = local;
  env.allowRemoteModels = !local;
  env.useBrowserCache = !local;
  env.useCustomCache = local;
  if (local) {
    const folder = new Map(
      Array.from(files.files ?? []).map(
        (f) => [f.webkitRelativePath.split("/").slice(1).join("/"), f] as const,
      ),
    );
    const onnxFile = qwen3 ? "onnx/model_q4f16.onnx" : "onnx/model_quantized.onnx";
    const expectedSize = qwen3 ? 569789750 : 512096557;
    const requiredFiles = [
      "config.json",
      "tokenizer.json",
      "tokenizer_config.json",
      onnxFile,
    ];
    if (qwen3) requiredFiles.push("generation_config.json");

    const missing = requiredFiles.filter((path) => !folder.get(path)?.size);
    if (missing.length || folder.get(onnxFile)?.size !== expectedSize) {
      throw new Error(
        `Elegí la carpeta completa de ${qwen3 ? "Qwen3 0.6B q4f16" : "Qwen 2.5 0.5B q8"}, no la subcarpeta onnx. ` +
          (missing.length
            ? "Faltan: " + missing.join(", ")
            : "El archivo ONNX no tiene el tamaño esperado."),
      );
    }
    // El caché local entrega archivos de la carpeta elegida, sin descargar el modelo.
    env.customCache = {
      async match(key: string) {
        const path = key
          .split(model + "/")
          .at(-1)!
          .replace(/^resolve\/[^/]+\//, "");
        const file = folder.get(path);
        return file
          ? new Response(file, {
              headers: { "Content-Length": String(file.size) },
            })
          : undefined;
      },
      async put() {},
    };
  } else {
    env.customCache = null;
  }
  if (env.backends.onnx.wasm) {
    env.backends.onnx.wasm.wasmPaths =
      location.origin + "/node_modules/@huggingface/transformers/dist/";
  }
  return pipeline("text-generation", model, {
    device: "webgpu",
    dtype,
    local_files_only: local,
    progress_callback(event) {
      if (event.status === "progress") {
        status.textContent =
          event.file + " · " + Math.round(event.progress) + "%";
      } else if (event.status === "done") {
        status.textContent = "Preparando el modelo en WebGPU…";
      }
    },
  });
}

let generate: Awaited<ReturnType<typeof loadModel>> | undefined;
const seconds = (start: number) =>
  ((performance.now() - start) / 1000).toFixed(1) + " s";

run.onclick = async () => {
  run.disabled = question.disabled = files.disabled = source.disabled = true;
  result.textContent = "";
  try {
    let timing = "Modelo en memoria";
    if (!generate) {
      status.textContent = "Cargando el modelo…";
      const start = performance.now();
      generate = await loadModel();
      timing = "Carga " + seconds(start);
      element("gpu").textContent =
        "Modelo cargado en WebGPU. Para cambiar de modelo, recargá la página.";
    }
    status.textContent = timing + " · Generando…";
    const start = performance.now();
    const out = await generate(messages(), {
      max_new_tokens: 150,
      do_sample: false,
      repetition_penalty: 1.05,
    });
    const first = Array.isArray(out[0]) ? out[0][0] : out[0];
    const reply = first.generated_text;
    const answer =
      typeof reply === "string" ? reply : (reply.at(-1)?.content ?? "");
    const cleanAnswer = isQwen3()
      ? answer.replace(/<think>[\s\S]*?(?:<\/think>|$)/g, "").trim()
      : answer.trim();
    result.textContent = cleanAnswer || "El modelo no completó la respuesta.";
    status.textContent = timing + " · Generación " + seconds(start);
  } catch (error) {
    status.textContent = "No se completó la prueba.";
    result.textContent = String(error);
  } finally {
    question.disabled = false;
    files.disabled = source.disabled = Boolean(generate);
    update();
  }
};

question.onchange = preview;
source.onchange = () => {
  update();
  preview();
};

files.onchange = update;
preview();
update();
void checkGPU();
