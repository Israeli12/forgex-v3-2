"use client";
import { useState } from "react";
import { Bell } from "lucide-react";
type AnnouncementType = "info" | "warning" | "success" | "error";
export default function AnnouncementComposer() {
  const [title, setTitle] = useState(""); const [message, setMessage] = useState(""); const [type, setType] = useState<AnnouncementType>("info"); const [loading, setLoading] = useState(false); const [done, setDone] = useState(false);
  const typeColors: Record<AnnouncementType, string> = { info: "border-blue-500 bg-blue-500/10 text-blue-400", warning: "border-yellow-500 bg-yellow-500/10 text-yellow-400", success: "border-green-500 bg-green-500/10 text-green-400", error: "border-red-500 bg-red-500/10 text-red-400" };
  const handleSubmit = async () => {
    if (!title || !message) return; setLoading(true);
    await fetch("/api/admin/announcements", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ title, message, type }) });
    setDone(true); setTitle(""); setMessage(""); setLoading(false); setTimeout(() => setDone(false), 3000);
  };
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-6 space-y-4">
      <div className="flex items-center gap-2 mb-2"><Bell className="w-4 h-4 text-indigo-400" /><h2 className="font-semibold text-white">New Announcement</h2></div>
      <div><label className="text-xs text-gray-500 mb-1 block">Type</label>
        <div className="flex gap-2">{(["info","warning","success","error"] as AnnouncementType[]).map((t) => (<button key={t} onClick={() => setType(t)} className={`px-3 py-1 rounded-lg border text-xs font-medium transition-all ${type === t ? typeColors[t] : "border-gray-700 text-gray-500 hover:border-gray-600"}`}>{t}</button>))}</div>
      </div>
      <div><label className="text-xs text-gray-500 mb-1 block">Title</label><input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="Maintenance window tonight" className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500" /></div>
      <div><label className="text-xs text-gray-500 mb-1 block">Message</label><textarea value={message} onChange={(e) => setMessage(e.target.value)} rows={3} placeholder="Message body..." className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2.5 text-white text-sm focus:outline-none focus:border-indigo-500 resize-none" /></div>
      {done && <p className="text-sm text-green-400">✅ Announcement posted.</p>}
      <button onClick={handleSubmit} disabled={loading || !title || !message} className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium py-2.5 rounded-lg transition-colors">{loading ? "Posting..." : "Post Announcement"}</button>
    </div>
  );
}
