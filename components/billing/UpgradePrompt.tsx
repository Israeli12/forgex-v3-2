import Link from "next/link";
import { Zap } from "lucide-react";
interface Props { message?: string; className?: string; }
export default function UpgradePrompt({ message = "You've reached your plan limit.", className = "" }: Props) {
  return (
    <div className={`bg-indigo-600/10 border border-indigo-500/20 rounded-xl p-5 flex items-center gap-4 ${className}`}>
      <div className="w-10 h-10 bg-indigo-600/20 rounded-lg flex items-center justify-center shrink-0"><Zap className="w-5 h-5 text-indigo-400" /></div>
      <div className="flex-1"><p className="text-sm font-medium text-white">{message}</p><p className="text-xs text-gray-400 mt-0.5">Upgrade your plan to continue building.</p></div>
      <Link href="/billing" className="shrink-0 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-4 py-2 rounded-lg transition-colors">Upgrade</Link>
    </div>
  );
}
