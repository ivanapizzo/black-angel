# Lectura con Qwen 2.5 1.5B

Esta prueba de terminal usa una carta simulada con Luna en Tauro y el tema emociones. Solo evalúa la redacción. No cambia el chat ni usa Firebase, MiniLM o una API de pago.

Con Node 22.23.1, desde la raíz del proyecto

```sh
cd experiments/qwen
npm ci --ignore-scripts
npm run preview
```

La vista previa permite leer el prompt antes de descargar el modelo. Abrí prompt.ts para editar los mensajes system y user. El primero define el rol y el segundo reúne los datos de la carta, la pregunta y la consigna. Para generar una respuesta, elegí una de estas opciones desde esa misma carpeta.

- Con descarga automática de Hugging Face y caché local, ejecutá `npm start`. Los pesos q8 de 1.5B ocupan 1,58 GB más el tokenizador. El progreso aparece cada dos segundos mientras llegan datos. Tras 90 s sin datos, el script reintenta hasta tres veces. Si se corta, volvé a ejecutar `npm start` sin borrar node_modules ni repetir `npm ci`. Conserva el archivo parcial y comprueba su SHA-256 al completar la descarga.
- Con una copia local que contenga config.json, el tokenizador y onnx/model_quantized.onnx, ejecutá `QWEN_PATH="/ruta/al/modelo" npm start`.

Para probar la reanudación con datos simulados, ejecutá `node --import tsx --test download.check.ts`.

Para cambiar la pregunta usá `npm start -- "¿Qué me ayuda a sentirme segura?"`. Se mantienen la carta simulada y el tema. El prompt pide dos frases breves. El corte técnico de 100 tokens puede truncar la respuesta.

Revisá si contesta la pregunta en español, usa la Luna en Tauro y evita inventar posiciones. La terminal muestra por separado la carga y la generación. wasm.mjs configura WebAssembly en Node con un hilo. Los tiempos pueden cambiar en un navegador.
