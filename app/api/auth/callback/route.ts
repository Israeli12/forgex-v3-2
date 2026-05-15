import { createClient } from "@/lib/supabase/server";
import { NextResponse } from "next/server";
export async function GET(request: Request) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = searchParams.get("next") ?? "/dashboard";
  if (code) {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.exchangeCodeForSession(code);
    if (!error && data?.user) {
      let redirectPath = next;
      if (next === "/dashboard") {
        const { data: profile } = await supabase.from("users").select("role").eq("id", data.user.id).single();
        if (profile?.role === "admin") redirectPath = "/admin";
      }
      return NextResponse.redirect(`${origin}${redirectPath}`);
    }
  }
  return NextResponse.redirect(`${origin}/login?error=auth_failed`);
}
