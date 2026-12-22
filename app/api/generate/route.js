import { NextResponse } from "next/server";
import { validateRequest } from "../../../lib/request.js";
import { getQueue } from "../../../lib/queue-instance.js";
import { QuotaError } from "../../../lib/queue.js";

export const runtime = "nodejs";

function clientId(req) {
  return req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "local";
}

export async function POST(req) {
  let body;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Ungültige Anfrage." }, { status: 400 });
  }

  const checked = validateRequest(body);
  if (checked.error) return NextResponse.json({ error: checked.error }, { status: 400 });

  try {
    const id = getQueue().submit(clientId(req), checked.value);
    return NextResponse.json({ id }, { status: 202 });
  } catch (err) {
    if (err instanceof QuotaError) return NextResponse.json({ error: err.message }, { status: 429 });
    throw err;
  }
}
