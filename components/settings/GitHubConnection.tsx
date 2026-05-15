"use client";
import { useState } from "react";
import { Github, CheckCircle, Unlink } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
interface Props { username?: string; onUpdate?: (username: string | null) => void; }
export default function GitHubConnection({ username, onUpdate }: Props) {
  const [token, setToken] = useState(""); const [loading, setLoading] = useState(false); const [error, setError] = useState("");
  const supabase = createClient();
  const handleConnect = async () => {
    if (!token) return; setLoading(true); setError("");
    try {
      const res = await fetch("https://api.github.com/user", { headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error("Invalid GitHub token");
      const ghUser = await res.json();
      const { data: { user } } = await supabase.auth.getUser();
      await supabase.from("users").update({ github_access_token: token, github_username: ghUser.login }).eq("id", user!.id);
      onUpdate?.(ghUser.login); setToken("");
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };
  const handleDisconnect = async () => {
    const { data: { user } } = await supabase.auth.getUser();
    await supabase.from("users").update({ github_access_token: null, github_username: null }).eq("id", user!.id);
    onUpdate?.(null);
  };
  if (username) return (
    <div className="flex items-center justify-between p-4 bg-green-500/5 border border-green-500/20 rounded-xl">
      <div className="flex items-center gap-3"><CheckCircle className="w-5 h-5 text-green-400" /><div><p className="text-sm font-medium text-white">GitHub Connected</p><p className="text-xs text-gray-400">@{username}</p></div></div>
      <button onClick={handleDisconnect} className="flex items-center gap-1.5 text-xs text-gray-400 hover:text-red-400 transition-colors"><Unlink className="w-3.5 h-3.5" />Disconnect</button>
    </div>
  );
  return (
    <div className="space-y-3">
      <div className="relative"><Github className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" /><input type="password" value={token} onChange={(e) => setToken(e.target.value)} placeholder="ghp_xxxxxxxxxxxx" className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2.5 text-white text-sm font-mono focus:outline-none focus:border-indigo-500" /></div>
      {error && <p className="text-xs text-red-400">{error}</p>}
      <button onClick={handleConnect} disabled={loading || !token} className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium py-2.5 rounded-lg transition-colors">{loading ? "Connecting..." : "Connect GitHub"}</button>
    </div>
  );
}
