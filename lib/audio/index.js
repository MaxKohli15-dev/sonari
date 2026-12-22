// Registry der Audio-Worker.
//
// Ein Audio-Worker ist ein Objekt mit:
//   name: string
//   generate({ stylePrompt, lyrics, durationSec, outPath }): Promise<void>
// Der Worker muss eine WAV-Datei nach outPath schreiben.
//
// Neue Worker (MusicGen, ACE-Step) werden hier registriert.

import { silentWorker } from "./silent-worker.js";

const workers = {
  silent: silentWorker, // Platzhalter: stille WAV, läuft ohne GPU
};

export function getAudioWorker(name = process.env.AUDIO_WORKER || "silent") {
  const worker = workers[name];
  if (!worker) throw new Error(`Unbekannter Audio-Worker: ${name}`);
  return worker;
}
