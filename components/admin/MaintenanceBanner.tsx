"use client";
import { useState } from "react";
import { AlertTriangle, X } from "lucide-react";
interface Props { message?: string; active?: boolean; }
export default function MaintenanceBanner({ message = "Scheduled maintenance in progress. Some features may be unavailable.", active = true }: Props) {
  const [dismissed, setDismissed] = useState(false);
  if (!active || dismissed) return null;
  return (
    <div className="bg-yellow-500/10 border-b border-yellow-500/20 px-4 py-2.5 flex items-center justify-between gap-3">
      <div className="flex items-center gap-2"><AlertTriangle className="w-4 h-4 text-yellow-400 shrink-0" /><p className="text-sm text-yellow-300">{message}</p></div>
      <button onClick={() => setDismissed(true)} className="text-yellow-400 hover:text-yellow-300 transition-colors"><X className="w-4 h-4" /></button>
    </div>
  );
}
