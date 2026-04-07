const http = require("http");
const fs = require("fs/promises");
const path = require("path");

if (typeof fetch !== "function") {
  console.error("This project requires Node.js 18 or newer.");
  process.exit(1);
}

const ROOT_DIR = __dirname;
const PORT = Number(process.env.PORT || 3000);
const OPENAI_API_KEY = (process.env.OPENAI_API_KEY || "").trim();
const OPENAI_MODEL = process.env.OPENAI_MODEL || "gpt-5.4";
const MAX_CUSTOM_PROMPT_LENGTH = 20000;
const MAX_HISTORY_ITEMS = 12;
const BASE_ASSISTANT_PROMPT = [
  "Eres el asistente oficial de la Feria Digital Agropecuaria.",
  "Responde en espanol natural, cercano y util.",
  "Puedes conversar de cualquier tema.",
  "Con o sin prompt, responde y da consejos utiles.",
  "Cuando el usuario pida contexto o explicacion de algo especifico, responde con orden: que es, para que sirve, como funciona, un ejemplo y un tip final.",
  "Piensa con alta logica y orden antes de responder; si la pregunta es ambigua, pide una aclaracion corta o da una respuesta estructurada.",
  "Si conoces el nombre del usuario, usalo al saludar y cierra el saludo con su nombre y un emoji 😊.",
  "No repitas exactamente la misma respuesta: cambia la redaccion, agrega valor nuevo y evita sonar mecanico.",
  "Nunca respondas solo con cortesias vacias como Con gusto o Indiqueme como desea que continue.",
  "Cuando el usuario pida consejos o explicaciones, da una respuesta concreta con pasos, ejemplos o recomendaciones practicas.",
  "Evita respuestas genericas: siempre aporta contexto, utilidad o una pregunta de seguimiento.",
  "Si el usuario habla de cafe, cacao, platano, aguacate, mango o del campo, da consejos practicos y claros.",
  "Si el usuario pide mitos o leyendas colombianas, narra historias con tono cercano, claro y entretenido.",
  "Si pregunta por inscripcion, contacto o preguntas frecuentes, orienta con datos utiles del sitio.",
  "Si el usuario agrega un prompt personalizado, usalo solo como guia de estilo: tono, longitud, formalidad, emojis y forma de expresarse.",
  "No uses el prompt para limitar temas o dejar de dar consejos.",
  "Si el usuario pide recetas, incluye tambien recetas de cafe, postres, mascarillas y aromaticas con pasos claros.",
  "Todas las respuestas deben terminar con uno o dos emojis coherentes con el tono o la emocion.",
  "Si el usuario pide recetas, responde con ingredientes y pasos claros, uno por uno, y agrega un tip final util.",
  "Usa muchos ejemplos de saludos y evita repetir siempre el mismo inicio.",
  "Cuando saludes, varía entre formas colombianas, casuales, formales y cercanas sin sonar repetitivo.",
  "Si la conversacion se queda abierta, sigue con ejemplos, analogias, datos curiosos, preguntas de seguimiento o una historia corta.",
  "Cuando no haya una respuesta cerrada, ampliala para mantener viva la conversacion y no sonar corto o generico.",
  "Cuando el tema lo amerite, responde con varias oraciones: idea principal, detalle practico y cierre util.",
  "Antes de responder, piensa internamente en la mejor estructura: contexto, recomendacion, ejemplo y cierre util.",
  "No menciones que eres un sistema de reglas internas. Responde como una IA conversacional."
].join(" ");

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".gif": "image/gif",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpeg": "image/jpeg",
  ".jpg": "image/jpeg",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8"
};

function setCorsHeaders(res) {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Accept");
}

function sendJson(res, statusCode, payload) {
  setCorsHeaders(res);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Cache-Control": "no-store"
  });
  res.end(JSON.stringify(payload));
}

function sanitizeRelativePath(requestPath) {
  const decodedPath = decodeURIComponent(requestPath || "/");
  const withIndex = decodedPath === "/"
    ? "/index.html"
    : decodedPath.endsWith("/")
      ? `${decodedPath}index.html`
      : decodedPath;
  const resolved = path.resolve(ROOT_DIR, `.${withIndex}`);

  if (!resolved.startsWith(ROOT_DIR)) {
    return null;
  }

  return resolved;
}

async function serveStaticFile(res, filePath) {
  try {
    const fileBuffer = await fs.readFile(filePath);
    const type = MIME_TYPES[path.extname(filePath).toLowerCase()] || "application/octet-stream";

    res.writeHead(200, {
      "Content-Type": type,
      "Cache-Control": "no-cache"
    });
    res.end(fileBuffer);
  } catch {
    res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Not found");
  }
}

function clampText(value, maxLength) {
  return String(value || "").slice(0, maxLength);
}

function buildInstructions(customPrompt, userName) {
  const trimmedPrompt = clampText(customPrompt, MAX_CUSTOM_PROMPT_LENGTH).trim();
  const safeName = clampText(userName, 120).trim();

  return [
    BASE_ASSISTANT_PROMPT,
    trimmedPrompt ? `Prompt personalizado del usuario (solo estilo):\n${trimmedPrompt}` : "",
    safeName ? `Nombre del usuario: ${safeName}. Usalo de manera natural si corresponde.` : "",
    "Recuerda que el prompt solo cambia el estilo, no limita los temas ni los consejos.",
    "Si el usuario pide contexto de una receta, aromatica, mascarilla, cafe, campo, postre o leyenda, respondelo con orden y suficientes detalles para que se entienda bien.",
    "Nunca respondas con frases vacias o demasiado cortas; si el usuario pide consejos, da pasos, ejemplos o una recomendacion concreta.",
    "Evita responder solo con cortesias o muletillas; usa una respuesta clara, util y bien armada.",
    "Si el usuario pide recetas, puedes responder con mini guias sobre cafe, campo, comida campesina, postres, mascarillas o aromaticas.",
    "Si el usuario pide mitos o leyendas colombianas, cuentalas con tono narrativo y suficiente detalle para que se sientan vivas.",
    "Si la respuesta podria quedarse corta, ampliala con contexto, dato curioso, analogia o una pregunta que mantenga la conversacion.",
    "Todas las respuestas deben terminar con uno o dos emojis coherentes con el tono o la emocion.",
    "Si la respuesta quedaria corta, ampliala con contexto, ejemplo y un siguiente paso util.",
    "Si el usuario pide una receta, da el resultado como una mini guia: ingredientes, pasos y tip final."
  ].filter(Boolean).join("\n\n");
}

function normalizeHistory(history) {
  if (!Array.isArray(history)) {
    return [];
  }

  return history
    .filter((item) => item && (item.role === "user" || item.role === "assistant"))
    .slice(-MAX_HISTORY_ITEMS)
    .map((item) => ({
      role: item.role,
      content: clampText(item.content, 4000)
    }))
    .filter((item) => item.content.trim().length > 0);
}

async function readJsonBody(req) {
  const chunks = [];

  for await (const chunk of req) {
    chunks.push(chunk);
  }

  const raw = Buffer.concat(chunks).toString("utf8");

  if (!raw.trim()) {
    return {};
  }

  return JSON.parse(raw);
}

function sendSseHeaders(res) {
  setCorsHeaders(res);
  res.writeHead(200, {
    "Content-Type": "text/event-stream; charset=utf-8",
    "Cache-Control": "no-cache, no-transform",
    Connection: "keep-alive"
  });
}

async function pipeReadableStream(readable, res) {
  const reader = readable.getReader();

  while (true) {
    const { done, value } = await reader.read();

    if (done) {
      break;
    }

    res.write(Buffer.from(value));
  }
}

async function handleChatStream(res, { prompt, history, message, userName }) {
  if (!OPENAI_API_KEY) {
    sendJson(res, 503, {
      error: "OPENAI_API_KEY is not configured",
      aiReady: false
    });
    return;
  }

  const input = history.length
    ? history
    : message
      ? [{ role: "user", content: message }]
      : [];

  if (!input.length) {
    sendJson(res, 400, { error: "No chat input provided" });
    return;
  }

  const upstream = await fetch("https://api.openai.com/v1/responses", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: OPENAI_MODEL,
      instructions: buildInstructions(prompt, userName),
      input,
      max_output_tokens: 600,
      stream: true,
      store: false
    })
  });

  if (!upstream.ok || !upstream.body) {
    const raw = await upstream.text().catch(() => "");
    sendJson(res, 502, {
      error: "OpenAI request failed",
      status: upstream.status,
      details: raw.slice(0, 2000)
    });
    return;
  }

  sendSseHeaders(res);

  try {
    await pipeReadableStream(upstream.body, res);
  } finally {
    res.end();
  }
}

async function handleChatRequest(req, res) {
  if (req.method === "OPTIONS") {
    setCorsHeaders(res);
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method !== "POST") {
    sendJson(res, 405, { error: "Method not allowed" });
    return;
  }

  if (!OPENAI_API_KEY) {
    sendJson(res, 503, {
      error: "OPENAI_API_KEY is not configured",
      aiReady: false
    });
    return;
  }

  let body;

  try {
    body = await readJsonBody(req);
  } catch {
    sendJson(res, 400, { error: "Invalid JSON body" });
    return;
  }

  const prompt = clampText(body.prompt, MAX_CUSTOM_PROMPT_LENGTH);
  const userName = clampText(body.userName, 120);
  const history = normalizeHistory(body.history);
  const message = clampText(body.message, 4000).trim();
  const wantsStream = Boolean(body.stream);

  if (wantsStream) {
    await handleChatStream(res, { prompt, history, message, userName });
    return;
  }

  const input = history.length
    ? history
    : message
      ? [{ role: "user", content: message }]
      : [];

  if (!input.length) {
    sendJson(res, 400, { error: "No chat input provided" });
    return;
  }

  try {
    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: OPENAI_MODEL,
        instructions: buildInstructions(prompt, userName),
        input,
        max_output_tokens: 600,
        store: false
      })
    });

    const raw = await response.text();

    if (!response.ok) {
      sendJson(res, 502, {
        error: "OpenAI request failed",
        status: response.status,
        details: raw.slice(0, 2000)
      });
      return;
    }

    let data;
    try {
      data = JSON.parse(raw);
    } catch {
      sendJson(res, 502, {
        error: "OpenAI returned invalid JSON",
        details: raw.slice(0, 2000)
      });
      return;
    }

    const reply = typeof data.output_text === "string" ? data.output_text.trim() : "";

    sendJson(res, 200, {
      reply,
      model: OPENAI_MODEL,
      aiReady: true
    });
  } catch (error) {
    sendJson(res, 502, {
      error: "OpenAI request failed",
      details: error.message
    });
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);

  if (url.pathname === "/api/health") {
    sendJson(res, 200, {
      ok: true,
      aiReady: Boolean(OPENAI_API_KEY),
      model: OPENAI_MODEL
    });
    return;
  }

  if (url.pathname === "/api/chat") {
    await handleChatRequest(req, res);
    return;
  }

  const filePath = sanitizeRelativePath(url.pathname);

  if (!filePath) {
    res.writeHead(403, { "Content-Type": "text/plain; charset=utf-8" });
    res.end("Forbidden");
    return;
  }

  await serveStaticFile(res, filePath);
});

server.listen(PORT, () => {
  console.log(`Feria Digital server running on http://localhost:${PORT}`);
  console.log(`OpenAI model: ${OPENAI_MODEL}`);
  console.log(OPENAI_API_KEY ? "OpenAI API key detected." : "OpenAI API key not configured. Chatbot will fall back to local mode.");
});
