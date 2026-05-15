"use client";
import { useState } from "react";
import { Share2, Copy, Check, X } from "lucide-react";
interface Props { artifactId: string; onClose: () => void; }
export default function ShareDialog({ artifactId, onClose }: Props) {
  const [shareUrl, setShareUrl] = useState(""); const [loading, setLoading] = useState(false); const [copied, setCopied] = useState(false);
  const handleGenerate = async () => {
    setLoading(true);
    const res = await fetch(`/api/artifacts/${artifactId}/share`, { method: "POST" });
    const data = await res.json(); setShareUrl(data.url); setLoading(false);
  };
  const handleCopy = async () => { await navigator.clipboard.writeText(shareUrl); setCopied(true); setTimeout(() => setCopied(false), 2000); };
  return (
    <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl p-6 w-full max-w-md space-y-4">
        <div className="flex items-center justify-between"><div className="flex items-center gap-2"><Share2 className="w-4 h-4 text-indigo-400" /><h3 className="font-semibold text-white">Share Artifact</h3></div><button onClick={onClose} className="text-gray-500 hover:text-white transition-colors"><X className="w-4 h-4" /></button></div>
        {shareUrl ? (
          <div className="flex items-center gap-2 bg-gray-800 rounded-lg px-3 py-2">
            <code className="text-xs text-white font-mono flex-1 truncate">{shareUrl}</code>
            <button onClick={handleCopy} className="text-gray-400 hover:text-white shrink-0">{copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}</button>
          </div>
        ) : (<button onClick={handleGenerate} disabled={loading} className="w-full bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium py-2.5 rounded-lg transition-colors">{loading ? "Generating..." : "Generate Share Link"}</button>)}
        <p className="text-xs text-gray-500">Share links expire after 24 hours.</p>
      </div>
    </div>
  );
}
