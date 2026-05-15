"use client";
import { useState, useEffect } from "react";
import { createClient } from "@/lib/supabase/client";
import { CheckCircle, ArrowLeft } from "lucide-react";
import Link from "next/link";
export default function GitHubSettingsPage() {
  const [profile, setProfile] = useState<any>(null); const [token, setToken] = useState(""); const [loading, setLoading] = useState(false); const [saved, setSaved] = useState(false); const [error, setError] = useState("");
  const supabase = createClient();
  useEffect(() => {
    const load = async () => { const { data: { user } } = await supabase.auth.getUser(); const { data } = await supabase.from("users").select("github_username, github_access_token").eq("id", user!.id).single(); setProfile(data); };
    load();
  }, []);
  const handleSave = async () => {
    if (!token) return; setLoading(true); setError("");
    try {
      const res = await fetch("https://api.github.com/user", { headers: { Authorization: `Bearer ${token}` } });
      if (!res.ok) throw new Error("Invalid GitHub token");
      const ghUser = await res.json();
      const { data: { user } } = await supabase.auth.getUser();
      await supabase.from("users").update({ github_access_token: token, github_username: ghUser.login }).eq("id", user!.id);
      setProfile({ github_username: ghUser.login }); setSaved(true); setToken("");
    } catch (err: any) { setError(err.message); } finally { setLoading(false); }
  };
  return (
    <div className="max-w-xl space-y-6">
      <div className="flex items-center gap-3"><Link href="/settings" className="text-gray-400 hover:text-white"><ArrowLeft className="w-5 h-5" /></Link><div><h1 className="text-2xl font-bold text-white">GitHub Connection</h1><p className="text-gray-400 text-sm">Connect GitHub to trigger builds</p></div></div>
      {profile?.github_username && (<div className="flex items-center gap-3 bg-green-500/10 border border-green-500/20 rounded-xl p-4"><CheckCircle className="w-5 h-5 text-green-400" /><div><p className="text-sm font-medium text-white">GitHub Connected</p><p className="text-xs text-gray-400">@{profile.github_username}</p></div></div>)}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
        <div><p className="text-sm font-medium text-white mb-1">Personal Access Token</p><p className="text-xs text-gray-500 mb-3">Go to GitHub → Settings → Developer Settings → Personal Access Tokens. Required scopes: <code className="text-indigo-400">repo, workflow</code></p><input type="password" value={token} onChange={(e) => setToken(e.target.value)} placeholder="ghp_xxxxxxxxxxxx" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm font-mono focus:outline-none focus:border-indigo-500" /></div>
        {error && <p className="text-sm text-red-400">{error}</p>}
        {saved && <p className="text-sm text-green-400">GitHub connected successfully ✅</p>}
        <button onClick={handleSave} disabled={loading || !token} className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-medium py-2.5 rounded-lg transition-colors text-sm">{loading ? "Connecting..." : "Save Token"}</button>
      </div>
    </div>
  );
}
