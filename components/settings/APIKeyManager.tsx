"use client";
import { useState, useEffect } from "react";
import { Key, Plus, Trash2, Copy, Check } from "lucide-react";
import { formatDate } from "@/lib/utils/format";
import { createClient } from "@/lib/supabase/client";
export default function APIKeyManager() {
  const [keys, setKeys] = useState<any[]>([]); const [name, setName] = useState(""); const [loading, setLoading] = useState(false); const [newKey, setNewKey] = useState(""); const [copied, setCopied] = useState(false);
  const supabase = createClient();
  const load = async () => { const { data: { user } } = await supabase.auth.getUser(); const { data } = await supabase.from("api_keys").select("*").eq("user_id", user!.id).order("created_at", { ascending: false }); setKeys(data || []); };
  useEffect(() => { load(); }, []);
  const handleCreate = async () => {
    if (!name) return; setLoading(true);
    const res = await fetch("/api/api-keys", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name }) });
    const data = await res.json(); setNewKey(data.key); setName(""); load(); setLoading(false);
  };
  const handleDelete = async (id: string) => { await fetch(`/api/api-keys/${id}`, { method: "DELETE" }); load(); };
  const handleCopy = async () => { await navigator.clipboard.writeText(newKey); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <div className="space-y-4">
      {newKey && (
        <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-4">
          <p className="text-sm font-medium text-green-400 mb-2">🎉 New key created — copy it now, it won&apos;t show again</p>
          <div className="flex items-center gap-2 bg-gray-900 rounded-lg px-3 py-2 font-mono">
            <code className="text-xs text-white flex-1 truncate">{newKey}</code>
            <button onClick={handleCopy} className="text-gray-400 hover:text-white transition-colors">{copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}</button>
          </div>
        </div>
      )}
      <div className="flex gap-3">
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. CI Pipeline" className="flex-1 bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" />
        <button onClick={handleCreate} disabled={loading || !name} className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium px-4 py-2.5 rounded-lg transition-colors whitespace-nowrap"><Plus className="w-4 h-4" />Create</button>
      </div>
      <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
        {keys.length > 0 ? (
          <div className="divide-y divide-gray-800">
            {keys.map((k) => (
              <div key={k.id} className="flex items-center justify-between px-5 py-4">
                <div className="flex items-center gap-3"><Key className="w-4 h-4 text-indigo-400" /><div><p className="text-sm font-medium text-white">{k.name}</p><p className="text-xs text-gray-500">Created {formatDate(k.created_at)}</p></div></div>
                <button onClick={() => handleDelete(k.id)} className="text-gray-500 hover:text-red-400 transition-colors"><Trash2 className="w-4 h-4" /></button>
              </div>
            ))}
          </div>
        ) : <div className="text-center py-10"><Key className="w-8 h-8 text-gray-700 mx-auto mb-2" /><p className="text-gray-500 text-sm">No API keys yet</p></div>}
      </div>
    </div>
  );
}
