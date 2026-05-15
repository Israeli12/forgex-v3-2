import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { triggerProjectBuild } from "@/lib/build-engine/trigger";
export async function POST(request: Request) {
  try {
    const supabase = await createClient();
    const { data: { user } } = await supabase.auth.getUser();
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    const { projectId, buildType, branch } = await request.json();
    const build = await triggerProjectBuild({ projectId, userId: user.id, buildType, branch });
    return NextResponse.json({ buildId: build.id });
  } catch (error: any) { return NextResponse.json({ error: error.message }, { status: 500 }); }
}
