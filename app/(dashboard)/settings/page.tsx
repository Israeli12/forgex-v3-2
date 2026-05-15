import { createClient } from "@/lib/supabase/server";
import Link from "next/link";
import { User, Github, Bell, Shield } from "lucide-react";
export default async function SettingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();
  const { data: profile } = await supabase.from("users").select("github_username").eq("id", user!.id).single();
  const sections = [
    { href: "/settings/profile", icon: User, title: "Profile", desc: "Update your name and avatar" },
    { href: "/settings/github", icon: Github, title: "GitHub Connection", desc: profile?.github_username ? `Connected as @${profile.github_username}` : "Connect GitHub to trigger builds" },
    { href: "/settings/notifications", icon: Bell, title: "Notifications", desc: "Configure email notifications" },
    { href: "/settings/security", icon: Shield, title: "Security", desc: "Manage password and sessions" },
  ];
  return (
    <div className="space-y-6 max-w-2xl">
      <div><h1 className="text-2xl font-bold text-white">Settings</h1><p className="text-gray-400 text-sm mt-1">Manage your account preferences</p></div>
      <div className="space-y-3">
        {sections.map(({ href, icon: Icon, title, desc }) => (
          <Link key={href} href={href} className="flex items-center gap-4 bg-gray-900 border border-gray-800 hover:border-indigo-500/50 rounded-xl p-4 transition-all group">
            <div className="w-10 h-10 bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-indigo-600/20 transition-colors"><Icon className="w-5 h-5 text-gray-400 group-hover:text-indigo-400 transition-colors" /></div>
            <div><p className="text-sm font-medium text-white">{title}</p><p className="text-xs text-gray-500">{desc}</p></div>
          </Link>
        ))}
      </div>
    </div>
  );
}
