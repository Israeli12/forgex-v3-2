import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import { triggerBuild } from "@/lib/github/actions";

export async function POST(req: Request, { params }: { params: { id: string } }) {
  try {
    const supabase = await createClient();
    
    // Look up the build
    const { data: build, error: buildError } = await supabase
      .from("builds")
      .select("*, projects(*)")
      .eq("id", params.id)
      .single();

    if (buildError || !build) {
      return NextResponse.json({ error: "Build not found" }, { status: 404 });
    }

    const project = build.projects;

    // We will use the central GitHub token from env variables
    const token = process.env.GITHUB_TOKEN;
    if (!token) {
      throw new Error("Central GITHUB_TOKEN not configured");
    }

    // Trigger the actual build workflow
    // Here we pass project details instead of just buildId
    await triggerBuild({
      token,
      repoUrl: project.repo_url,
      zipUrl: project.zip_url,
      source: project.source,
      branch: build.branch || project.default_branch || "main",
      framework: project.framework,
      buildType: build.build_type,
      buildId: build.id
    });

    // Update status to queued/building
    await supabase.from("builds").update({ status: "queued" }).eq("id", build.id);

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Dispatch error:", error);
    
    // Update build to failed if dispatch fails
    const supabase = await createClient();
    await supabase.from("builds").update({ 
      status: "failed", 
      error_message: error.message || "Failed to dispatch build" 
    }).eq("id", params.id);
    
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
