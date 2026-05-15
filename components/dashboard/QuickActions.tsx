import Link from "next/link";
import { Plus, Hammer, Package, BarChart2 } from "lucide-react";
const actions = [
  { href: "/projects/new", icon: Plus, label: "New Project", desc: "Import from GitHub or ZIP" },
  { href: "/builds", icon: Hammer, label: "View Builds", desc: "See all your builds" },
  { href: "/artifacts", icon: Package, label: "Artifacts", desc: "Download APKs and AABs" },
  { href: "/analytics", icon: BarChart2, label: "Analytics", desc: "Build performance stats" },
];
export default function QuickActions() {
  return (
    <div className="grid grid-cols-2 gap-3">
      {actions.map(({ href, icon: Icon, label, desc }) => (
        <Link key={href} href={href} className="group flex items-center gap-3 p-3 bg-gray-900 border border-gray-800 hover:border-indigo-500/40 rounded-xl transition-all">
          <div className="w-9 h-9 bg-gray-800 rounded-lg flex items-center justify-center group-hover:bg-indigo-600/20 transition-colors"><Icon className="w-4 h-4 text-gray-400 group-hover:text-indigo-400 transition-colors" /></div>
          <div><p className="text-sm font-medium text-white">{label}</p><p className="text-xs text-gray-500">{desc}</p></div>
        </Link>
      ))}
    </div>
  );
}
