import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import crypto from "crypto";

export async function POST(req: Request) {
  const rawBody = await req.text();
  const signature = req.headers.get("x-hub-signature-256");
  const secret = process.env.GITHUB_WEBHOOK_SECRET || "";

  if (secret) {
    const expected = "sha256=" + crypto.createHmac("sha256", secret).update(rawBody).digest("hex");
    if (signature !== expected) return NextResponse.json({ error: "Invalid signature" }, { status: 401 });
  }

  const event = req.headers.get("x-github-event");
  const payload = JSON.parse(rawBody);

  if (event === "workflow_run") {
    const { workflow_run } = payload;
    const supabase = await createClient();
    const runId = workflow_run.id;
    const conclusion = workflow_run.conclusion;
    const status = workflow_run.status;

    const newStatus = status === "completed" ? (conclusion === "success" ? "success" : "failed") : status === "in_progress" ? "building" : "queued";

    await supabase.from("builds").update({
      status: newStatus,
      ...(newStatus === "building" && { started_at: new Date().toISOString() }),
      ...(["success", "failed"].includes(newStatus) && { finished_at: new Date().toISOString() }),
    }).eq("workflow_run_id", runId);
  }

  return NextResponse.json({ received: true });
}
