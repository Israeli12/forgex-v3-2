"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import { FRAMEWORKS } from "@/lib/utils/constants";
import { Github, ArrowLeft } from "lucide-react";
import Link from "next/link";
export default function NewGithubProjectPage() {
  const [name, setName] = useState(""); const [description, setDescription] = useState(""); const [repoUrl, setRepoUrl] = useState(""); const [branch, setBranch] = useState("main"); const [framework, setFramework] = useState(""); const [loading, setLoading] = useState(false); const [error, setError] = useState("");
  const router = useRouter(); const supabase = createClient();
  const handleCreate = async () => {
    if (!name || !repoUrl || !framework) { setError("Please fill in all required fields"); return; }
    setLoading(true); setError("");
    const { data: { user } } = await supabase.auth.getUser();
    const { data, error: err } = await supabase.from("projects").insert({ user_id: user!.id, name, description, repo_url: repoUrl, default_branch: branch, framework, source: "github" }).select().single();
    if (err) { setError(err.message); setLoading(false); } else { router.push(`/projects/${data.id}`); }
  };
  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="flex items-center gap-3"><Link href="/projects/new" className="text-gray-400 hover:text-white"><ArrowLeft className="w-5 h-5" /></Link><div><h1 className="text-2xl font-bold text-white">Connect GitHub Repo</h1><p className="text-gray-400 text-sm mt-0.5">Link your repository to ForgeX</p></div></div>
      {error && <div className="bg-red-500/10 border border-red-500/20 text-red-400 text-sm rounded-lg p-3">{error}</div>}
      <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
        <div><label className="text-sm text-gray-400 mb-1 block">Project Name *</label><input value={name} onChange={(e) => setName(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" placeholder="My Awesome App" /></div>
        <div><label className="text-sm text-gray-400 mb-1 block">Description</label><input value={description} onChange={(e) => setDescription(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" placeholder="Optional" /></div>
        <div><label className="text-sm text-gray-400 mb-1 block">GitHub Repo URL *</label><div className="relative"><Github className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" /><input value={repoUrl} onChange={(e) => setRepoUrl(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" placeholder="https://github.com/username/repo" /></div></div>
        <div><label className="text-sm text-gray-400 mb-1 block">Branch</label><input value={branch} onChange={(e) => setBranch(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" placeholder="main" /></div>
        <div><label className="text-sm text-gray-400 mb-2 block">Framework *</label><div className="grid grid-cols-2 gap-2">{FRAMEWORKS.map((f) => (<button key={f.value} onClick={() => setFramework(f.value)} className={`flex items-center gap-2 px-3 py-2.5 rounded-lg border text-sm transition-all ${framework === f.value ? "border-indigo-500 bg-indigo-600/20 text-white" : "border-gray-700 bg-gray-800 text-gray-400 hover:border-gray-600"}`}><span>{f.icon}</span>{f.label}</button>))}</div></div>
        <button onClick={handleCreate} disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white font-medium py-2.5 rounded-lg transition-colors text-sm">{loading ? "Creating..." : "Create Project"}</button>
      </div>
    </div>
  );
}
