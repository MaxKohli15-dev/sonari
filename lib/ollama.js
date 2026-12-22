// Einfacher Client für die Ollama-HTTP-API (/api/generate ohne Streaming).

export async function generate(prompt) {
  const baseUrl = (process.env.OLLAMA_URL || "http://localhost:11434").replace(/\/$/, "");
  const model = process.env.OLLAMA_MODEL || "llama3.1";

  const res = await fetch(`${baseUrl}/api/generate`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ model, prompt, stream: false }),
    signal: AbortSignal.timeout(180_000),
  });

  if (!res.ok) {
    throw new Error(`Ollama antwortete mit HTTP ${res.status}. Läuft Ollama unter ${baseUrl}?`);
  }

  const data = await res.json();
  return String(data.response ?? "").trim();
}
