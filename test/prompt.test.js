import { test } from "node:test";
import assert from "node:assert/strict";
import { buildLyricsPrompt, buildMusicPrompt } from "../lib/prompt.js";

const input = {
  description: "Ein Sommerlied über das Meer",
  genre: "Pop",
  mood: "fröhlich",
};

test("Lyrics-Prompt enthält Beschreibung, Genre und Stimmung", () => {
  const prompt = buildLyricsPrompt(input);
  assert.match(prompt, /Ein Sommerlied über das Meer/);
  assert.match(prompt, /Genre: Pop/);
  assert.match(prompt, /Stimmung: fröhlich/);
  assert.match(prompt, /Refrain/);
});

test("Musik-Prompt enthält Eingaben und verlangt Stil-Angaben", () => {
  const prompt = buildMusicPrompt(input);
  assert.match(prompt, /Ein Sommerlied über das Meer/);
  assert.match(prompt, /Genre: Pop/);
  assert.match(prompt, /Stimmung: fröhlich/);
  assert.match(prompt, /Tempo \(BPM\)/);
});

test("Musik-Prompt ist eine einzige Zeile", () => {
  assert.equal(buildMusicPrompt(input).includes("\n"), false);
});
