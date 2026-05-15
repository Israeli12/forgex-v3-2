"use client";
import { useState, useEffect } from "react";
import { GitBranch, Loader } from "lucide-react";
interface Props { repoUrl: string; value: string; onChange: (branch: string) => void; }
export default function BranchPicker({ repoUrl, value, onChange }: Props) {
  const [branches, setBranches] = useState<string[]>([]); const [loading, setLoading] = useState(false);
  useEffect(() => {
    if (!repoUrl) return; setLoading(true);
    fetch(`/api/github/branches?repo=${encodeURIComponent(repoUrl)}`).then((r) => r.json()).then((data) => { setBranches(data.branches || []); setLoading(false); }).catch(() => setLoading(false));
  }, [repoUrl]);
  if (!repoUrl) return null;
  return (
    <div className="relative">
      <GitBranch className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
      {loading && <Loader className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500 animate-spin" />}
      <select value={value} onChange={(e) => onChange(e.target.value)} className="w-full bg-gray-800 border border-gray-700 rounded-lg pl-10 pr-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 appearance-none">
        {branches.length > 0 ? branches.map((b) => <option key={b} value={b}>{b}</option>) : <option value={value}>{value || "main"}</option>}
      </select>
    </div>
  );
}
