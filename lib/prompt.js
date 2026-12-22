// Prompt-Erstellung für Lyrics und den Musik-Stil.
// Reine Funktionen ohne Abhängigkeiten, damit sie einfach testbar sind.

/**
 * @param {{ description: string, genre: string, mood: string }} input
 * @returns {string}
 */
export function buildLyricsPrompt({ description, genre, mood }) {
  return [
    "Du schreibst Liedtexte für einen Song.",
    `Thema: ${description}`,
    `Genre: ${genre}`,
    `Stimmung: ${mood}`,
    "Struktur: 2 Strophen, 1 Refrain, optional eine Bridge.",
    "Gib ausschließlich den Liedtext aus, ohne Erklärungen.",
  ].join("\n");
}

/**
 * @param {{ description: string, genre: string, mood: string }} input
 * @returns {string}
 */
export function buildMusicPrompt({ description, genre, mood }) {
  return [
    "Erstelle einen englischen Stil-Prompt für ein KI-Musikmodell.",
    `Beschreibung: ${description}`,
    `Genre: ${genre}`,
    `Stimmung: ${mood}`,
    "Nenne Instrumente, Tempo (BPM), Klangfarbe und Gesangsstil.",
    "Höchstens 40 Wörter, eine Zeile, ohne Erklärungen.",
  ].join(" ");
}
