/**
 * Cloudflare Worker — Tokens de un solo uso para ElevenLabs (Scribe v3 Live)
 * -------------------------------------------------------------------------
 * Igual que los de Soniox/Speechmatics/AssemblyAI: el navegador pide aquí un
 * token temporal y tu API key real vive solo en Cloudflare como secret.
 * El token sirve para UNA sesión de dictado y caduca a los 15 min si no se usa.
 *
 * ── DESPLIEGUE (2 minutos, sin instalar nada) ─────────────────────────────
 * 1. https://dash.cloudflare.com → Workers & Pages → Create → Worker.
 * 2. Nombre (ej. "elevenlabs-token"), Deploy, luego "Edit code".
 * 3. Borra el ejemplo y pega TODO este archivo. Deploy.
 * 4. Settings → Variables and Secrets → Add:
 *      - Type: Secret   Name: ELEVENLABS_API_KEY   Value: (tu API key de ElevenLabs)
 *    Guarda y vuelve a Deploy.
 * 5. Copia la URL del Worker y pégala en la app:
 *    Configuración → "URL del proxy ElevenLabs".
 * ──────────────────────────────────────────────────────────────────────────
 */

const ALLOWED_ORIGINS = [
  "https://drgtinformes.github.io",
  "http://localhost:5500",
  "http://127.0.0.1:5500",
  "http://localhost:8000",
];

function corsHeaders(origin) {
  const allow = ALLOWED_ORIGINS.includes(origin) ? origin : ALLOWED_ORIGINS[0];
  return {
    "Access-Control-Allow-Origin": allow,
    "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type",
    "Vary": "Origin",
  };
}

function jsonResponse(obj, status, headers) {
  return new Response(JSON.stringify(obj), {
    status,
    headers: { ...headers, "Content-Type": "application/json", "Cache-Control": "no-store" },
  });
}

export default {
  async fetch(request, env) {
    const origin = request.headers.get("Origin") || "";
    const headers = corsHeaders(origin);

    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers });
    }
    if (request.method !== "GET" && request.method !== "POST") {
      return new Response("Method Not Allowed", { status: 405, headers });
    }
    if (!env.ELEVENLABS_API_KEY) {
      return jsonResponse({ error: "Falta el secret ELEVENLABS_API_KEY en el Worker." }, 500, headers);
    }

    try {
      const r = await fetch("https://api.elevenlabs.io/v1/single-use-token/realtime_scribe", {
        method: "POST",
        headers: { "xi-api-key": env.ELEVENLABS_API_KEY },
      });
      if (!r.ok) {
        const detail = await r.text();
        return jsonResponse({ error: "ElevenLabs token failed", status: r.status, detail }, 502, headers);
      }
      const data = await r.json(); // { token: "sutkn_..." }
      return jsonResponse({ token: data.token }, 200, headers);
    } catch (err) {
      return jsonResponse({ error: "Worker exception", detail: String(err) }, 500, headers);
    }
  },
};
