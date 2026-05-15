"use client";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";
import { LogOut, Bell } from "lucide-react";
import type { User } from "@supabase/supabase-js";
export default function Topbar({ user }: { user: User }) {
  const router = useRouter();
  const supabase = createClient();
  const handleSignOut = async () => { await supabase.auth.signOut(); router.push("/login"); };
  return (
    <header className="h-14 bg-gray-900 border-b border-gray-800 flex items-center justify-between px-6">
      <div />
      <div className="flex items-center gap-3">
        <button className="text-gray-400 hover:text-white transition-colors"><Bell className="w-5 h-5" /></button>
        <div className="flex items-center gap-2">
          <img src={user.user_metadata?.avatar_url || "/avatar.png"} alt="avatar" className="w-8 h-8 rounded-full bg-gray-700" />
          <span className="text-sm text-gray-300">{user.user_metadata?.full_name || user.email}</span>
        </div>
        <button onClick={handleSignOut} className="text-gray-400 hover:text-red-400 transition-colors"><LogOut className="w-4 h-4" /></button>
      </div>
    </header>
  );
}
