"use client";
import { useState, useRef } from "react";
import { Upload, FileArchive, X } from "lucide-react";
import { validateZip } from "@/lib/zip/validate";
import { formatBytes } from "@/lib/utils/format";
interface Props { onFile: (file: File) => void; file: File | null; onClear: () => void; }
export default function DropZone({ onFile, file, onClear }: Props) {
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  const handleFile = (f: File) => {
    const result = validateZip(f);
    if (!result.valid) { setError(result.error || "Invalid file"); return; }
    setError(""); onFile(f);
  };
  if (file) return (
    <div className="flex items-center justify-between bg-gray-800 border border-gray-700 rounded-lg px-4 py-3">
      <div className="flex items-center gap-3">
        <FileArchive className="w-5 h-5 text-indigo-400" />
        <div><p className="text-sm text-white">{file.name}</p><p className="text-xs text-gray-500">{formatBytes(file.size)}</p></div>
      </div>
      <button onClick={onClear} className="text-gray-500 hover:text-red-400"><X className="w-4 h-4" /></button>
    </div>
  );
  return (
    <div>
      <div onDragOver={(e) => { e.preventDefault(); setDragging(true); }} onDragLeave={() => setDragging(false)} onDrop={(e) => { e.preventDefault(); setDragging(false); const f = e.dataTransfer.files[0]; if (f) handleFile(f); }} onClick={() => ref.current?.click()} className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${dragging ? "border-indigo-500 bg-indigo-600/10" : "border-gray-700 hover:border-gray-600"}`}>
        <Upload className="w-8 h-8 text-gray-600 mx-auto mb-2" />
        <p className="text-sm text-gray-400">Drag & drop your ZIP or <span className="text-indigo-400">browse</span></p>
        <p className="text-xs text-gray-600 mt-1">Max 100MB • .zip only</p>
        <input ref={ref} type="file" accept=".zip" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) handleFile(f); }} />
      </div>
      {error && <p className="text-xs text-red-400 mt-1">{error}</p>}
    </div>
  );
}
