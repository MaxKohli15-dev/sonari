// Platzhalter-Worker: schreibt eine stille WAV-Datei.
import { writeFile } from "node:fs/promises";
import { silentWavBuffer } from "../wav.js";

export const silentWorker = {
  name: "silent",
  async generate({ outPath, durationSec }) {
    await writeFile(outPath, silentWavBuffer(durationSec));
  },
};
