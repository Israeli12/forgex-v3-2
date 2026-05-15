"use client";
import { useState, useCallback } from "react";
import { Upload, FileArchive, X, AlertTriangle, CheckCircle } from "lucide-react";
import FrameworkDetector from "./FrameworkDetector";

interface ValidationResult {
  valid: boolean; errors: string[]; warnings: string[];
  detection?: { framework: string; confidence: string; signals: string[]; hasForgeXConfig: boolean };
}

interface Props { onReady: (file: File, framework: string) => void; }

export default function HtmlZipUploader({ onReady }: Props) {
  const [file, setFile] = useState<File | null>(null);
  const [validating, setValidating] = useState(false);
  const [result, setResult] = useState<ValidationResult | null>(null);
  const [framework, setFramework] = useState("html");
  const [dragging, setDragging] = useState(false);

  const validate = async (f: File) => {
    setFile(f); setValidating(true); setResult(null);
    const formData = new FormData(); formData.append("file", f);
    const res = await fetch("/api/upload/validate", { method: "POST", body: formData });
    const data = await res.json();
    setResult(data);
    if (data.detection?.framework) setFramework(data.detection.framework);
    setValidating(false);
    if (data.valid) onReady(f, data.detection?.framework || "html");
  };

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault(); setDragging(false);
    const f = e.dataTransfer.files[0];
    if (f?.name.endsWith(".zip")) validate(f);
  }, []);

  const handleSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]; if (f) validate(f);
  };

  const clear = () => { setFile(null); setResult(null); setFramework("html"); };

  return (
    <div className="space-y-4">
      {!file ? (
        <div
          onDrop={handleDrop} onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          className={`border-2 border-dashed rounded-xl p-10 text-center transition-all cursor-pointer ${dragging ? "border-indigo-500 bg-indigo-600/5" : "border-gray-700 hover:border-indigo-500/50 hover:bg-gray-900"}`}>
          <label htmlFor="zip-upload" className="cursor-pointer block">
            <Upload className="w-10 h-10 text-gray-600 mx-auto mb-3" />
            <p className="text-white font-semibold mb-1">Drop your ZIP here</p>
            <p className="text-gray-500 text-sm mb-4">or click to browse</p>
            <p className="text-xs text-gray-600">Must include <code className="text-indigo-400">index.html</code> and <code className="text-indigo-400">forgex.json</code> at root • Max 100MB</p>
          </label>
          <input id="zip-upload" type="file" accept=".zip" className="hidden" onChange={handleSelect} />
        </div>
      ) : (
        <div className="bg-gray-900 border border-gray-800 rounded-xl p-4">
          <div className="flex items-center gap-3">
            <FileArchive className="w-8 h-8 text-indigo-400 shrink-0" />
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-white truncate">{file.name}</p>
              <p className="text-xs text-gray-500">{(file.size / 1024 / 1024).toFixed(2)} MB</p>
            </div>
            {validating && <div className="text-xs text-gray-400 animate-pulse">Validating...</div>}
            {!validating && result && (result.valid ? <CheckCircle className="w-5 h-5 text-green-400" /> : <AlertTriangle className="w-5 h-5 text-red-400" />)}
            <button onClick={clear} className="text-gray-500 hover:text-white transition-colors"><X className="w-4 h-4" /></button>
          </div>
        </div>
      )}

      {result && (
        <div className="space-y-2">
          {result.errors.map((e) => (
            <div key={e} className="flex items-start gap-2 text-sm text-red-400 bg-red-500/5 border border-red-500/20 rounded-lg p-3">
              <X className="w-4 h-4 shrink-0 mt-0.5" />{e}
            </div>
          ))}
          {result.warnings.map((w) => (
            <div key={w} className="flex items-start gap-2 text-sm text-yellow-400 bg-yellow-500/5 border border-yellow-500/20 rounded-lg p-3">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />{w}
            </div>
          ))}
          {result.detection && (
            <FrameworkDetector result={result.detection as any} onOverride={(fw) => { setFramework(fw); onReady(file!, fw); }} />
          )}
        </div>
      )}
    </div>
  );
}
