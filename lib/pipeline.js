// Ablauf eines Jobs: Lyrics → Stil-Prompt → Audio-Worker → ffmpeg (WAV → MP3).
import { mkdir, rm } from "node:fs/promises";
import path from "node:path";
import { buildLyricsPrompt, buildMusicPrompt } from "./prompt.js";
import { generate } from "./ollama.js";
import { getAudioWorker } from "./audio/index.js";
import { wavToMp3 } from "./convert.js";

const DURATION_SEC = 15;

/**
 * @param {{ description: string, genre: string, mood: string, lyrics: string }} input
 * @param {string} jobId
 * @returns {Promise<{ lyrics: string, stylePrompt: string, filePath: string }>}
 */
export async function runPipeline(input, jobId) {
  const outDir = path.join(process.cwd(), "storage");
  await mkdir(outDir, { recursive: true });

  const lyrics = input.lyrics || (await generate(buildLyricsPrompt(input)));
  const stylePrompt = await generate(buildMusicPrompt(input));

  const wavPath = path.join(outDir, `${jobId}.wav`);
  const mp3Path = path.join(outDir, `${jobId}.mp3`);

  await getAudioWorker().generate({ stylePrompt, lyrics, durationSec: DURATION_SEC, outPath: wavPath });
  await wavToMp3(wavPath, mp3Path);
  await rm(wavPath, { force: true });

  return { lyrics, stylePrompt, filePath: mp3Path };
}
