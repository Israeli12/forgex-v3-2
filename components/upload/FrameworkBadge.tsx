import { FRAMEWORKS } from "@/lib/utils/constants";
export default function FrameworkBadge({ framework }: { framework: string }) {
  const fw = FRAMEWORKS.find((f) => f.value === framework);
  if (!fw) return null;
  return (
    <span className="inline-flex items-center gap-1.5 bg-indigo-600/20 border border-indigo-500/20 text-indigo-400 text-xs font-medium px-2.5 py-1 rounded-full">
      {fw.icon} {fw.label}
    </span>
  );
}
