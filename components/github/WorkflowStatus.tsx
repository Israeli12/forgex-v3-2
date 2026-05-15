import { CheckCircle, XCircle, Clock, Loader, ExternalLink } from "lucide-react";
interface Props { runId?: number; status: string; conclusion?: string; url?: string; }
export default function WorkflowStatus({ runId, status, conclusion, url }: Props) {
  const isRunning = status === "in_progress" || status === "queued";
  const isDone = status === "completed";
  const isSuccess = isDone && conclusion === "success";
  const isFailed = isDone && conclusion !== "success";
  const icon = isRunning ? <Loader className="w-4 h-4 text-yellow-400 animate-spin" /> : isSuccess ? <CheckCircle className="w-4 h-4 text-green-400" /> : isFailed ? <XCircle className="w-4 h-4 text-red-400" /> : <Clock className="w-4 h-4 text-gray-400" />;
  const label = isRunning ? "Running" : isSuccess ? "Passed" : isFailed ? `Failed (${conclusion})` : status;
  return (
    <div className="flex items-center gap-2">
      {icon}
      <span className={`text-sm ${isSuccess ? "text-green-400" : isFailed ? "text-red-400" : isRunning ? "text-yellow-400" : "text-gray-400"}`}>{label}</span>
      {url && <a href={url} target="_blank" rel="noopener noreferrer" className="text-gray-500 hover:text-indigo-400 transition-colors ml-1"><ExternalLink className="w-3.5 h-3.5" /></a>}
    </div>
  );
}
