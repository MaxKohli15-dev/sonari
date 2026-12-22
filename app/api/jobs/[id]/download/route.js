import { readFile } from "node:fs/promises";
import { getQueue } from "../../../../../lib/queue-instance.js";

export const runtime = "nodejs";

export async function GET(_req, { params }) {
  const { id } = await params;
  const job = getQueue().get(id);
  if (!job || job.status !== "done") {
    return new Response("Nicht gefunden.", { status: 404 });
  }

  const data = await readFile(job.result.filePath);
  return new Response(data, {
    headers: {
      "content-type": "audio/mpeg",
      "content-disposition": `attachment; filename="sonari-${id}.mp3"`,
    },
  });
}
