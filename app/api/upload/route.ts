import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";

export async function POST(req: Request) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const formData = await req.formData();
  const file = formData.get("file") as File;
  if (!file) return NextResponse.json({ error: "No file provided" }, { status: 400 });

  const maxSize = 100 * 1024 * 1024; // 100MB
  if (file.size > maxSize) return NextResponse.json({ error: "File too large. Max 100MB." }, { status: 413 });

  if (!file.name.endsWith(".zip")) return NextResponse.json({ error: "Only ZIP files accepted" }, { status: 400 });

  const filePath = `${user.id}/${Date.now()}_${file.name.replace(/[^a-zA-Z0-9._-]/g, "_")}`;
  const buffer = await file.arrayBuffer();

  const { error } = await supabase.storage.from("project-zips").upload(filePath, buffer, { contentType: "application/zip", upsert: false });
  if (error) return NextResponse.json({ error: error.message }, { status: 500 });

  const { data: { publicUrl } } = supabase.storage.from("project-zips").getPublicUrl(filePath);
  return NextResponse.json({ url: publicUrl, path: filePath, size: file.size }, { status: 201 });
}
