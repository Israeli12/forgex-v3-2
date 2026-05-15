import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
export async function DELETE(request: Request, { params }: { params: { id: string } }) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  await supabase.from("api_keys").delete().eq("id", params.id).eq("user_id", user.id);
  return NextResponse.json({ success: true });
}
