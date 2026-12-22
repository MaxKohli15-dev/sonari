# Sonari

Sonari ist ein kostenloser, öffentlich einsehbarer KI-Musikgenerator im Stil von Suno.
Du beschreibst deinen Song, wählst Genre und Stimmung und bekommst einen Song als MP3.

Der gesamte Code dieses Projekts ist eigenständig geschrieben.

**Lizenz:** Alle Rechte vorbehalten. Der Quellcode ist öffentlich einsehbar, darf aber ohne
schriftliche Genehmigung von Cortz Co nicht kopiert, verändert, verbreitet oder verwendet werden.
Siehe [LICENSE](LICENSE).

## Funktionen

- Formular: Songbeschreibung, Genre, Stimmung, optionale Lyrics
- Lyrics und Musik-Prompt über ein lokales Ollama-Modell
- Austauschbarer Audio-Worker (aktuell ein Platzhalter, der eine stille WAV-Datei erzeugt)
- Konvertierung WAV → MP3 mit ffmpeg
- In-Memory-Job-Warteschlange mit Limit pro Nutzer (5 Generierungen pro Tag)

## Einrichtung

Voraussetzungen: Node.js 20+, [Ollama](https://ollama.com), [ffmpeg](https://ffmpeg.org) (im `PATH`).

1. **Ollama installieren und ein Modell laden**

   ```powershell
   ollama pull llama3.1
   ```

2. **ffmpeg installieren** (z. B. über winget)

   ```powershell
   winget install Gyan.FFmpeg
   ```

   Danach ein neues Terminal öffnen, damit `ffmpeg` im `PATH` liegt.

3. **Abhängigkeiten installieren**

   ```powershell
   npm install
   ```

4. **Umgebungsvariablen anlegen**

   ```powershell
   Copy-Item .env.example .env.local
   ```

   `OLLAMA_URL` und `OLLAMA_MODEL` in `.env.local` bei Bedarf anpassen.

5. **Entwicklungsserver starten**

   ```powershell
   npm run dev
   ```

   Danach im Browser `http://localhost:3000` öffnen.

Tests: `npm test`

## Projektstruktur

- `app/` – Next.js-Seite (Formular, Player) und API-Routen (`/api/generate`, `/api/jobs/[id]`)
- `lib/prompt.js` – Prompt-Erstellung für Lyrics und Musik
- `lib/pipeline.js` – Ablauf: Lyrics → Stil-Prompt → Audio-Worker → ffmpeg
- `lib/audio/` – Audio-Worker-Schnittstelle und Implementierungen
- `lib/queue.js` – In-Memory-Warteschlange mit Limit pro Nutzer
- `storage/` – erzeugte Dateien (wird nicht versioniert)

## Audio-Worker

Ein Worker implementiert `generate({ stylePrompt, lyrics, durationSec, outPath })` und schreibt
eine WAV-Datei nach `outPath`. Der Worker wird über `lib/audio/index.js` registriert.
Aktuell ist nur `silent` verfügbar. MusicGen und ACE-Step sollen über dieselbe Schnittstelle folgen.

## Hinweise

- Es gibt keine Authentifizierung und keine Datenbank. Jobs und Limits liegen im Arbeitsspeicher
  und gehen beim Neustart verloren.
- Das Nutzerlimit identifiziert Nutzer über die IP-Adresse (bzw. `X-Forwarded-For`).
- Separate Modelllizenzen: Ollama-Modelle, Audio-Modelle und ffmpeg unterliegen eigenen Lizenzen.
  Siehe [NOTICE](NOTICE).
