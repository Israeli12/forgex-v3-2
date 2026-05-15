import { cn } from "@/lib/utils/cn";
interface BadgeProps { variant?: "default" | "success" | "error" | "warning" | "info"; children: React.ReactNode; className?: string; }
export default function Badge({ variant = "default", children, className }: BadgeProps) {
  const variants = { default: "bg-gray-700 text-gray-300", success: "bg-green-500/10 text-green-400 border border-green-500/20", error: "bg-red-500/10 text-red-400 border border-red-500/20", warning: "bg-yellow-500/10 text-yellow-400 border border-yellow-500/20", info: "bg-blue-500/10 text-blue-400 border border-blue-500/20" };
  return <span className={cn("inline-flex items-center px-2.5 py-1 rounded-full text-xs font-medium", variants[variant], className)}>{children}</span>;
}
