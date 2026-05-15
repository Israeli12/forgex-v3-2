"use client";
import { useEffect, useRef } from "react";
import { useBuildLogs } from "@/hooks/useBuildLogs";
import { Loader } from "lucide-react";
export default function BuildLogsViewer({ buildId }: { buildId: string }) {
  const { logs, loading } = useBuildLogs(buildId);
  const bottomRef = useRef<HTMLDivElement>(null);
  useEffect(() => { bottomRef.current?.scrollIntoView({ behavior: "smooth" }); }, [logs]);
  if (loading) return <div className="flex items-center justify-center py-12"><Loader className="w-5 h-5 text-indigo-400 animate-spin" /></div>;
  return (
    <div className="bg-gray-950 rounded-xl border border-gray-800 p-4 h-96 overflow-y-auto font-mono text-xs">
      <pre className="text-gray-300 whitespace-pre-wrap leading-relaxed">{logs}</pre>
      <div ref={bottomRef} />
    </div>
  );
}
