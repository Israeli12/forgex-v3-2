"use client";
import { Loader, CheckCircle, XCircle } from "lucide-react";
interface Props { progress: number; status: "uploading" | "done" | "error"; fileName?: string; }
export default function UploadProgress({ progress, status, fileName }: Props) {
  return (
    <div className="bg-gray-900 border border-gray-800 rounded-xl p-4 space-y-3">
      <div className="flex items-center gap-3">
        {status === "uploading" && <Loader className="w-4 h-4 text-indigo-400 animate-spin" />}
        {status === "done" && <CheckCircle className="w-4 h-4 text-green-400" />}
        {status === "error" && <XCircle className="w-4 h-4 text-red-400" />}
        <p className="text-sm text-white truncate">{fileName || "Uploading..."}</p>
        <span className="text-xs text-gray-500 ml-auto">{progress}%</span>
      </div>
      <div className="w-full bg-gray-800 rounded-full h-1.5">
        <div className={`h-1.5 rounded-full transition-all duration-300 ${status === "done" ? "bg-green-500" : status === "error" ? "bg-red-500" : "bg-indigo-500"}`} style={{ width: `${progress}%` }} />
      </div>
    </div>
  );
}
