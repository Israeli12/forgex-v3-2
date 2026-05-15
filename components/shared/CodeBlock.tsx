"use client";
import CopyButton from "./CopyButton";

interface Props { code: string; language?: string; className?: string; }
export default function CodeBlock({ code, language = "bash", className = "" }: Props) {
  return (
    <div className={`relative group bg-gray-950 border border-gray-800 rounded-lg overflow-hidden ${className}`}>
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-800">
        <span className="text-xs text-gray-500 font-mono">{language}</span>
        <CopyButton text={code} />
      </div>
      <pre className="px-4 py-3 text-xs text-gray-300 font-mono whitespace-pre-wrap overflow-x-auto leading-relaxed">{code}</pre>
    </div>
  );
}
