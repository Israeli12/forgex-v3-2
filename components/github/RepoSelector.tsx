"use client";
import { useState, useEffect } from "react";
import { Github, Search } from "lucide-react";
interface Props { token: string; onSelect: (repo: any) => void; selected?: string; }
export default function RepoSelector({ token, onSelect, selected }: Props) {
  const [repos, setRepos] = useState<any[]>([]);
  const [search, setSearch] = useState("");
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!token) return;
    fetch("/api/github/repos").then((r) => r.json()).then((data) => { setRepos(Array.isArray(data) ? data : []); setLoading(false); }).catch(() => setLoading(false));
  }, [token]);
  const filtered = repos.filter((r) => r.full_name?.toLowerCase().includes(search.toLowerCase()));
  return (
    <div className="space-y-2">
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" placeholder="Search repos..." />
      </div>
      <div className="max-h-48 overflow-y-auto space-y-1">
        {loading ? <p className="text-sm text-gray-500 text-center py-4">Loading repos...</p> : filtered.length === 0 ? <p className="text-sm text-gray-500 text-center py-4">No repos found</p> : filtered.map((repo) => (
          <button key={repo.id} onClick={() => onSelect(repo)} className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-colors text-left ${selected === repo.full_name ? "bg-indigo-600/20 border border-indigo-500/20 text-indigo-400" : "hover:bg-gray-800 text-gray-300"}`}>
            <Github className="w-4 h-4 shrink-0" />
            <span className="truncate">{repo.full_name}</span>
            {repo.private && <span className="text-xs bg-gray-700 px-1.5 py-0.5 rounded ml-auto">Private</span>}
          </button>
        ))}
      </div>
    </div>
  );
}
