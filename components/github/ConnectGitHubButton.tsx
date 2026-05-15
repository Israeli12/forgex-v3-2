"use client";
import { Github } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
export default function ConnectGitHubButton({ className = "" }: { className?: string }) {
  const supabase = createClient();
  const handleConnect = async () => {
    await supabase.auth.signInWithOAuth({ provider: "github", options: { scopes: "repo workflow", redirectTo: `${window.location.origin}/api/auth/callback` } });
  };
  return (
    <button onClick={handleConnect} className={`flex items-center gap-2 bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white font-medium px-4 py-2.5 rounded-lg transition-colors text-sm ${className}`}>
      <Github className="w-4 h-4" />Connect GitHub
    </button>
  );
}
