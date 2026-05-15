"use client";
import { CheckCircle, XCircle, AlertCircle, Loader } from "lucide-react";
interface ValidationResult { valid: boolean; framework?: string; warnings?: string[]; errors?: string[]; }
interface Props { result: ValidationResult | null; loading?: boolean; }
export default function ZipValidator({ result, loading = false }: Props) {
  if (loading) return <div className="flex items-center gap-2 text-sm text-gray-400"><Loader className="w-4 h-4 animate-spin" />Validating ZIP...</div>;
  if (!result) return null;
  return (
    <div className={`rounded-lg border p-4 space-y-2 ${result.valid ? "bg-green-500/5 border-green-500/20" : "bg-red-500/5 border-red-500/20"}`}>
      <div className="flex items-center gap-2">
        {result.valid ? <CheckCircle className="w-4 h-4 text-green-400" /> : <XCircle className="w-4 h-4 text-red-400" />}
        <p className="text-sm font-medium text-white">{result.valid ? `Valid ZIP — ${result.framework?.replace("_", " ")} detected` : "Invalid ZIP"}</p>
      </div>
      {result.errors?.map((e) => <p key={e} className="text-xs text-red-400 flex items-center gap-1"><XCircle className="w-3 h-3" />{e}</p>)}
      {result.warnings?.map((w) => <p key={w} className="text-xs text-yellow-400 flex items-center gap-1"><AlertCircle className="w-3 h-3" />{w}</p>)}
    </div>
  );
}
