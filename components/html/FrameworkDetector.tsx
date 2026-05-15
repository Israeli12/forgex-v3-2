"use client";
import { useState, useCallback } from "react";
import { CheckCircle, AlertCircle, RefreshCw } from "lucide-react";
import { FRAMEWORKS } from "@/lib/utils/constants";

interface DetectionResult {
  framework: string; confidence: "high" | "medium" | "low";
  signals: string[]; hasForgeXConfig: boolean;
}

interface Props {
  result: DetectionResult | null;
  onOverride: (framework: string) => void;
}

const confidenceColor = { high: "text-green-400", medium: "text-yellow-400", low: "text-gray-400" };
const confidenceLabel = { high: "High confidence", medium: "Medium confidence", low: "Low confidence" };

export default function FrameworkDetector({ result, onOverride }: Props) {
  const [showOverride, setShowOverride] = useState(false);

  if (!result) return null;

  const fw = FRAMEWORKS.find((f) => f.value === result.framework);
  const label = fw ? `${fw.icon} ${fw.label}` : result.framework;

  return (
    <div className="space-y-3">
      <div className={`flex items-center justify-between p-4 rounded-xl border ${result.confidence === "high" ? "bg-green-500/5 border-green-500/20" : "bg-yellow-500/5 border-yellow-500/20"}`}>
        <div className="flex items-center gap-3">
          {result.confidence === "high"
            ? <CheckCircle className="w-5 h-5 text-green-400 shrink-0" />
            : <AlertCircle className="w-5 h-5 text-yellow-400 shrink-0" />}
          <div>
            <p className="text-sm font-semibold text-white">Detected: {label}</p>
            <p className={`text-xs ${confidenceColor[result.confidence]}`}>
              {confidenceLabel[result.confidence]} — {result.signals.join(", ")}
            </p>
          </div>
        </div>
        <button onClick={() => setShowOverride(!showOverride)}
          className="flex items-center gap-1 text-xs text-gray-400 hover:text-white transition-colors ml-4 shrink-0">
          <RefreshCw className="w-3 h-3" />Change
        </button>
      </div>

      {showOverride && (
        <div className="grid grid-cols-3 gap-2">
          {FRAMEWORKS.map((f) => (
            <button key={f.value} onClick={() => { onOverride(f.value); setShowOverride(false); }}
              className={`flex items-center gap-2 p-3 rounded-lg border text-left transition-all ${result.framework === f.value ? "border-indigo-500 bg-indigo-600/10" : "border-gray-800 bg-gray-900 hover:border-indigo-500/40"}`}>
              <span className="text-lg">{f.icon}</span>
              <span className="text-xs font-medium text-white">{f.label}</span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
