"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, FolderOpen, Hammer, Package, BarChart2, Settings, CreditCard, Key } from "lucide-react";
const links = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/projects", label: "Projects", icon: FolderOpen },
  { href: "/builds", label: "Builds", icon: Hammer },
  { href: "/artifacts", label: "Artifacts", icon: Package },
  { href: "/analytics", label: "Analytics", icon: BarChart2 },
  { href: "/api-keys", label: "API Keys", icon: Key },
  { href: "/billing", label: "Billing", icon: CreditCard },
  { href: "/settings", label: "Settings", icon: Settings },
];
export default function Sidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-60 bg-gray-900 border-r border-gray-800 flex flex-col">
      <div className="p-5 border-b border-gray-800">
        <h1 className="text-lg font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">ForgeX Studio</h1>
      </div>
      <nav className="flex-1 p-3 space-y-1">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || pathname.startsWith(href + "/");
          return (
            <Link key={href} href={href} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${active ? "bg-indigo-600/20 text-indigo-400 border border-indigo-500/20" : "text-gray-400 hover:text-white hover:bg-gray-800"}`}>
              <Icon className="w-4 h-4" />{label}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-gray-800">
        <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-lg p-3">
          <p className="text-xs text-indigo-400 font-medium">Free Plan</p>
          <p className="text-xs text-gray-500 mt-0.5">10 builds / month</p>
          <Link href="/billing" className="text-xs text-indigo-400 hover:text-indigo-300 mt-2 block">Upgrade to Pro →</Link>
        </div>
      </div>
    </aside>
  );
}
