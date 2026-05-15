import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { sendBuildSuccessEmail, sendBuildFailedEmail } from "@/lib/notifications/email";
export async function GET(request: Request, { params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data } = await supabase.from("builds").select("logs, status").eq("id", params.id).single();
  return NextResponse.json(data);
}
export async function POST(request: Request, { params }: { params: { id: string } }) {
  try {
    const supabase = await createClient();
    const { status, logs, apk_url, error_message, duration_seconds } = await request.json();
    const { data: build } = await supabase.from("builds").update({ status, logs, apk_url, error_message, duration_seconds, finished_at: new Date().toISOString() }).eq("id", params.id).select("*, projects(name), users(email)").single();
    if (build) {
      const email = build.users?.email; const projectName = build.projects?.name;
      if (email && projectName) {
        if (status === "success") await sendBuildSuccessEmail({ to: email, projectName, buildType: build.build_type, buildId: build.id, downloadUrl: apk_url }).catch(console.error);
        else if (status === "failed") await sendBuildFailedEmail({ to: email, projectName, buildType: build.build_type, buildId: build.id, errorMessage: error_message }).catch(console.error);
      }
    }
    return NextResponse.json({ success: true });
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
