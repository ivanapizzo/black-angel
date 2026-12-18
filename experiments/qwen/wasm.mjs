// Usamos WebAssembly en Node para probar la misma vía de ejecución que en la web.
import * as ort from "onnxruntime-web";
ort.env.wasm.numThreads = 1;
globalThis[Symbol.for("onnxruntime")] = ort;
await import("@huggingface/transformers");
// Resolver los binarios WASM desde el paquete instalado.
ort.env.wasm.wasmPaths = undefined;
