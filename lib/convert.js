// Wandelt eine WAV-Datei mit ffmpeg in MP3 um.
import { spawn } from "node:child_process";

export function wavToMp3(inputPath, outputPath) {
  return new Promise((resolve, reject) => {
    const proc = spawn(
      "ffmpeg",
      ["-y", "-loglevel", "error", "-i", inputPath, "-codec:a", "libmp3lame", "-b:a", "192k", outputPath],
      { windowsHide: true },
    );

    let stderr = "";
    proc.stderr.on("data", (chunk) => (stderr += chunk));
    proc.on("error", (err) => reject(new Error(`ffmpeg konnte nicht gestartet werden: ${err.message}`)));
    proc.on("close", (code) => {
      if (code === 0) resolve();
      else reject(new Error(`ffmpeg ist mit Code ${code} beendet: ${stderr.trim()}`));
    });
  });
}
