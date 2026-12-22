// Eine gemeinsame Queue-Instanz pro Prozess (übersteht das Neuladen der Routen im Dev-Modus).
import { createQueue } from "./queue.js";
import { runPipeline } from "./pipeline.js";

export function getQueue() {
  if (!globalThis.__sonariQueue) {
    globalThis.__sonariQueue = createQueue({
      handler: runPipeline,
      concurrency: 1,
      dailyLimit: 5,
    });
  }
  return globalThis.__sonariQueue;
}
