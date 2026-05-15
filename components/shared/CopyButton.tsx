"use client";
import { useState } from "react";
import { Copy, Check } from "lucide-react";

interface Props { text: string; className?: string; }
export default function CopyButton({ text, className = "" }: Props) {
  const [copied, setCopied] = useState(false);
  const handleCopy = async () => {
    await navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };
  return (
    <button onClick={handleCopy} className={`text-gray-400 hover:text-white transition-colors ${className}`} title="Copy to clipboard">
      {copied ? <Check className="w-4 h-4 text-green-400" /> : <Copy className="w-4 h-4" />}
    </button>
  );
}
