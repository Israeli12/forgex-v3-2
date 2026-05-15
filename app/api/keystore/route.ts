import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
import crypto from "crypto";

function generatePassword(length = 24): string {
  return crypto.randomBytes(length).toString("base64").replace(/[^a-zA-Z0-9]/g, "").slice(0, length);
}

// GET — download keystore as .jks file
export async function GET(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const { searchParams } = new URL(req.url);
  const projectId = searchParams.get("project_id");
  if (!projectId) return NextResponse.json({ error: "project_id required" }, { status: 400 });

  const { data } = await supabase.from("keystores").select("keystore_b64, alias, created_at").eq("project_id", projectId).eq("user_id", user.id).single();
  if (!data) return NextResponse.json({ error: "No keystore for this project yet. Trigger a build first." }, { status: 404 });

  const buffer = Buffer.from(data.keystore_b64, "base64");
  return new Response(buffer, {
    headers: {
      "Content-Type": "application/octet-stream",
      "Content-Disposition": `attachment; filename="${data.alias}-release.jks"`,
    },
  });
}

// POST — called by GitHub Actions to get or create keystore for a build
export async function POST(req: Request) {
  const supabase = await createClient();
  const { build_id } = await req.json();
  if (!build_id) return NextResponse.json({ error: "build_id required" }, { status: 400 });

  const { data: build } = await supabase.from("builds")
    .select("*, projects(id, name, app_id, user_id)")
    .eq("id", build_id).single();
  if (!build) return NextResponse.json({ error: "Build not found" }, { status: 404 });

  const projectId = build.project_id;
  const userId = build.user_id;
  const appId = build.projects?.app_id || "com.forgex.app";
  const appName = build.projects?.name || "ForgeX App";

  // Return existing keystore if already generated
  const { data: existing } = await supabase.from("keystores")
    .select("*").eq("project_id", projectId).eq("user_id", userId).single();
  if (existing) {
    return NextResponse.json({
      keystore_b64: existing.keystore_b64,
      alias: existing.alias,
      key_password: existing.key_password,
      store_password: existing.store_password,
    });
  }

  // Generate new keystore via GitHub Actions side — we just store the config
  // GitHub Actions generates the actual .jks using keytool on the runner
  const alias = appId.replace(/\./g, "-");
  const keyPassword = generatePassword();
  const storePassword = generatePassword();

  // Store the config; workflow will generate + re-upload the actual .jks
  const { error } = await supabase.from("keystores").insert({
    project_id: projectId,
    user_id: userId,
    alias,
    key_password: keyPassword,
    store_password: storePassword,
    app_id: appId,
    app_name: appName,
    keystore_b64: "", // filled in by workflow after generation
  });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  return NextResponse.json({ alias, key_password: keyPassword, store_password: storePassword, app_id: appId, app_name: appName }, { status: 201 });
}
