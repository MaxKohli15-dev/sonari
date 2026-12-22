"use client";

import { useEffect, useState } from "react";
import { GENRES, MOODS } from "../lib/request.js";

export default function Home() {
  const [form, setForm] = useState({
    description: "",
    genre: GENRES[0],
    mood: MOODS[0],
    lyrics: "",
  });
  const [jobId, setJobId] = useState(null);
  const [job, setJob] = useState(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  // Job-Status abfragen, bis der Job fertig oder fehlgeschlagen ist.
  useEffect(() => {
    if (!jobId) return;
    let stopped = false;

    const poll = async () => {
      try {
        const res = await fetch(`/api/jobs/${jobId}`);
        const data = await res.json();
        if (!res.ok) throw new Error(data.error || "Unbekannter Fehler.");
        if (stopped) return;

        setJob(data);
        if (data.status === "queued" || data.status === "running") {
          setTimeout(poll, 2000);
        } else {
          setBusy(false);
          if (data.status === "error") setError(data.error || "Generierung fehlgeschlagen.");
        }
      } catch (err) {
        if (!stopped) {
          setError(err.message);
          setBusy(false);
        }
      }
    };

    poll();
    return () => {
      stopped = true;
    };
  }, [jobId]);

  function update(field) {
    return (e) => setForm((f) => ({ ...f, [field]: e.target.value }));
  }

  async function onSubmit(e) {
    e.preventDefault();
    setError("");
    setJob(null);
    setBusy(true);

    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Anfrage fehlgeschlagen.");
      setJobId(data.id);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <main>
      <h1>Sonari</h1>

      <form onSubmit={onSubmit}>
        <label>
          Songbeschreibung
          <textarea
            required
            rows={3}
            maxLength={500}
            value={form.description}
            onChange={update("description")}
            placeholder="z. B. Ein Sommerlied über eine Fahrt ans Meer"
          />
        </label>

        <label>
          Genre
          <select value={form.genre} onChange={update("genre")}>
            {GENRES.map((g) => (
              <option key={g}>{g}</option>
            ))}
          </select>
        </label>

        <label>
          Stimmung
          <select value={form.mood} onChange={update("mood")}>
            {MOODS.map((m) => (
              <option key={m}>{m}</option>
            ))}
          </select>
        </label>

        <label>
          Lyrics (optional, sonst erzeugt Ollama welche)
          <textarea
            rows={6}
            maxLength={2000}
            value={form.lyrics}
            onChange={update("lyrics")}
          />
        </label>

        <button type="submit" disabled={busy}>
          {busy ? "Wird generiert …" : "Song generieren"}
        </button>
      </form>

      {error && <p className="error">{error}</p>}

      {job?.status === "done" && job.result && (
        <section className="result">
          <h2>Ergebnis</h2>
          <audio controls src={job.result.audioUrl} />
          <a href={job.result.audioUrl} download>
            MP3 herunterladen
          </a>
          <div>
            <strong>Lyrics</strong>
            <pre>{job.result.lyrics}</pre>
          </div>
          <div>
            <strong>Stil-Prompt</strong>
            <pre>{job.result.stylePrompt}</pre>
          </div>
        </section>
      )}
    </main>
  );
}
