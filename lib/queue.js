// In-Memory-Job-Warteschlange mit Generierungslimit pro Nutzer.
import { randomUUID } from "node:crypto";

const DAY_MS = 24 * 60 * 60 * 1000;

export class QuotaError extends Error {}

/**
 * @param {{ handler: (input: any, jobId: string) => Promise<any>, concurrency?: number, dailyLimit?: number, now?: () => number }} opts
 */
export function createQueue({ handler, concurrency = 1, dailyLimit = 5, now = Date.now }) {
  const jobs = new Map();
  const waiting = [];
  const usage = new Map(); // Nutzer -> Zeitstempel der letzten Generierungen
  let running = 0;

  function reserve(owner) {
    const t = now();
    const recent = (usage.get(owner) ?? []).filter((ts) => t - ts < DAY_MS);
    if (recent.length >= dailyLimit) {
      usage.set(owner, recent);
      throw new QuotaError(`Limit erreicht: maximal ${dailyLimit} Generierungen pro Tag.`);
    }
    recent.push(t);
    usage.set(owner, recent);
  }

  function pump() {
    while (running < concurrency && waiting.length > 0) {
      const job = waiting.shift();
      running++;
      job.status = "running";
      Promise.resolve()
        .then(() => handler(job.input, job.id))
        .then(
          (result) => {
            job.status = "done";
            job.result = result;
          },
          (err) => {
            job.status = "error";
            job.error = err?.message || String(err);
            console.error(`Job ${job.id} fehlgeschlagen:`, err);
          },
        )
        .finally(() => {
          running--;
          pump();
        });
    }
  }

  return {
    /** Legt einen Job an. Wirft QuotaError, wenn das Tageslimit erreicht ist. */
    submit(owner, input) {
      reserve(owner);
      const job = { id: randomUUID(), status: "queued", input, result: null, error: null };
      jobs.set(job.id, job);
      waiting.push(job);
      pump();
      return job.id;
    },
    get(id) {
      return jobs.get(id) ?? null;
    },
  };
}
