import { test } from "node:test";
import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { ensureWeights, modelId } from "./download";

test("reanuda tras un corte, verifica el archivo y luego usa la caché", async t => {
  const cache = await mkdtemp(join(tmpdir(), "qwen-test-"));
  t.after(() => rm(cache, { recursive: true, force: true }));
  const source = {
    url: "https://example.invalid",
    size: 6,
    sha256: createHash("sha256").update("abcdef").digest("hex"),
  };
  const requests: string[] = [];
  const request: typeof fetch = async (_, options) => {
    requests.push(new Headers(options?.headers).get("Range")!);
    if (requests.length === 1) return new Response("abc");
    return new Response("def", { status: 206, headers: { "Content-Range": "bytes 3-5/6" } });
  };
  await ensureWeights(cache, source, request);
  await ensureWeights(cache, source, request);
  assert.deepEqual(requests, ["bytes=0-", "bytes=3-"]);
  assert.equal(await readFile(join(cache, modelId, "onnx/model_quantized.onnx"), "utf8"), "abcdef");
});
