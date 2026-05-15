"use client";
import { useBuildStatus } from "@/hooks/useBuildStatus";
import { CheckCircle, XCircle, Clock, Loader, Ban } from "lucide-react";
interface Props { buildId: string; initialStatus: string; }
export default function BuildStatusBadge({ buildId, initialStatus }: Props) {
  const { status } = useBuildStatus(buildId, initialStatus);
  const config: Record<string, { icon: any; label: string; classes: string }> = {
    success: { icon: CheckCircle, label: "Success", classes: "bg-green-500/10 text-green-400 border-green-500/20" },
    failed: { icon: XCircle, label: "Failed", classes: "bg-red-500/10 text-red-400 border-red-500/20" },
    building: { icon: Loader, label: "Building", classes: "bg-yellow-500/10 text-yellow-400 border-yellow-500/20" },
    queued: { icon: Clock, label: "Queued", classes: "bg-blue-500/10 text-blue-400 border-blue-500/20" },
    pending: { icon: Clock, label: "Pending", classes: "bg-gray-700 text-gray-400 border-gray-600" },
    cancelled: { icon: Ban, label: "Cancelled", classes: "bg-gray-700 text-gray-400 border-gray-600" },
  };
  const { icon: Icon, label, classes } = config[status] || config.pending;
  return (
    <span className={`inline-flex items-center gap-1.5 text-xs font-medium px-2.5 py-1 rounded-full border ${classes}`}>
      <Icon className={`w-3 h-3 ${status === "building" ? "animate-spin" : ""}`} />{label}
    </span>
  );
}
