"use client";
import { useState } from "react";
import { Download, Loader } from "lucide-react";
interface Props { url: string; fileName?: string; className?: string; }
export default function DownloadButton({ url, fileName, className = "" }: Props) {
  const [loading, setLoading] = useState(false);
  const handleDownload = async () => {
    setLoading(true);
    const res = await fetch(url); const blob = await res.blob();
    const a = document.createElement("a"); a.href = URL.createObjectURL(blob); a.download = fileName || "artifact"; a.click();
    setLoading(false);
  };
  return (
    <button onClick={handleDownload} disabled={loading} className={`flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors ${className}`}>
      {loading ? <Loader className="w-4 h-4 animate-spin" /> : <Download className="w-4 h-4" />}{loading ? "Downloading..." : "Download"}
    </button>
  );
}
