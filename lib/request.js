// Gemeinsame Optionen und Validierung der Formulareingaben.
// Ohne Node-Abhängigkeiten, damit die Seite (Client) sie ebenfalls importieren kann.

export const GENRES = ["Pop", "Rock", "Hip-Hop", "Elektronisch", "Jazz", "Folk", "Ambient", "Lo-Fi"];
export const MOODS = ["fröhlich", "melancholisch", "energetisch", "ruhig", "romantisch", "düster"];

const str = (v) => (typeof v === "string" ? v : "");

/**
 * @param {unknown} body
 * @returns {{ value: { description: string, genre: string, mood: string, lyrics: string } } | { error: string }}
 */
export function validateRequest(body) {
  if (!body || typeof body !== "object") return { error: "Ungültige Anfrage." };

  const description = str(body.description).trim();
  const genre = str(body.genre).trim();
  const mood = str(body.mood).trim();
  const lyrics = str(body.lyrics).trim();

  if (!description) return { error: "Bitte beschreibe deinen Song." };
  if (description.length > 500) return { error: "Beschreibung: maximal 500 Zeichen." };
  if (!GENRES.includes(genre)) return { error: "Unbekanntes Genre." };
  if (!MOODS.includes(mood)) return { error: "Unbekannte Stimmung." };
  if (lyrics.length > 2000) return { error: "Lyrics: maximal 2000 Zeichen." };

  return { value: { description, genre, mood, lyrics } };
}
