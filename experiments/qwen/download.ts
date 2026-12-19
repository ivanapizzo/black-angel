import { createHash } from "node:crypto";
import { createReadStream, createWriteStream } from "node:fs";
import { mkdir, rename, stat } from "node:fs/promises";
import { dirname, join } from "node:path";
import { pipeline } from "node:stream/promises";
import { setTimeout as wait } from "node:timers/promises";

export const modelId = "onnx-community/Qwen2.5-1.5B-Instruct";
const revision = "d54957e3af1be04546436e874a60fe386041b244";
const file = "onnx/model_quantized.onnx";
const weights = {
  size: 1578954293,
  sha256: "ee8364373c6fb35644c67fd8127cbee6c3d98ac889f8bb32ea4ac04a29650787",
  url: `https://huggingface.co/${modelId}/resolve/${revision}/${file}`,
};

async function sizeOf(path: string) {
  try {
    return (await stat(path)).size;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code === "ENOENT") return 0;
    throw error;
  }
}

export async function ensureWeights(cache: string, source = weights, request = fetch) {
  const target = join(cache, modelId, file);
  const partial = target + ".part";
  await mkdir(dirname(target), { recursive: true });
  if (await sizeOf(target) === source.size) {
    console.log("Pesos disponibles en caché.");
    return;
  }

  for (let attempt = 1; attempt <= 4; attempt++) {
    let loaded = await sizeOf(partial);
    if (loaded === source.size) break;
    console.log(`Descarga ${attempt}/4 desde ${Math.floor(loaded / 1e6)} MB`);
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 90000);
    try {
      const response = await request(source.url, {
        headers: { Range: `bytes=${loaded}-`, "Accept-Encoding": "identity" },
        signal: controller.signal,
      });
      const range = response.headers.get("content-range");
      const valid = response.status === 206
        ? range === `bytes ${loaded}-${source.size - 1}/${source.size}`
        : response.status === 200 && loaded === 0;
      if (!valid || !response.body) {
        controller.abort();
        throw new Error(`Respuesta de descarga inesperada (HTTP ${response.status}).`);
      }

      let lastUpdate = 0;
      const body = response.body;
      async function* chunks() {
        for await (const chunk of body!) {
          timeout.refresh();
          loaded += chunk.length;
          if (Date.now() - lastUpdate > 2000 || loaded === source.size) {
            lastUpdate = Date.now();
            console.log(`${(100 * loaded / source.size).toFixed(1)}% · ${Math.floor(loaded / 1e6)} MB`);
          }
          yield chunk;
        }
      }
      await pipeline(chunks(), createWriteStream(partial, { flags: "a" }));
      if (loaded === source.size) break;
      throw new Error("Descarga incompleta.");
    } catch (error) {
      controller.abort();
      if (attempt === 4) {
        throw new Error("Descarga interrumpida. Repetí npm start para reanudarla.", { cause: error });
      }
      console.warn("Se interrumpió la descarga. Reintentando…");
      await wait(2000 * attempt);
    } finally {
      clearTimeout(timeout);
    }
  }

  console.log("Verificando los pesos…");
  const hash = createHash("sha256");
  for await (const chunk of createReadStream(partial)) hash.update(chunk);
  if (hash.digest("hex") !== source.sha256) {
    await rename(partial, partial + ".invalid-" + Date.now());
    throw new Error("Archivo dañado. Se apartó de la caché. Repetí npm start.");
  }
  await rename(partial, target);
}
