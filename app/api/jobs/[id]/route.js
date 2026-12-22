import { NextResponse } from "next/server";
import { getQueue } from "../../../../lib/queue-instance.js";

export const runtime = "nodejs";

export async function GET(_req, { params }) {
  const { id } = await params;
  const job = getQueue().get(id);
  if (!job) return NextResponse.json({ error: "Job nicht gefunden." }, { status: 404 });

  return NextResponse.json({
    id: job.id,
    status: job.status,
    error: job.error,
    result:
      job.status === "done"
        ? {
            lyrics: job.result.lyrics,
            stylePrompt: job.result.stylePrompt,
            audioUrl: `/api/jobs/${job.id}/download`,
          }
        : null,
  });
}
