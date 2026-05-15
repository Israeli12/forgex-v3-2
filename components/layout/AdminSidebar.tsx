"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { LayoutDashboard, Users, Hammer, FolderOpen, CreditCard, HardDrive, Bell, FileText, Github, Key, Settings, Flag } from "lucide-react";
const links = [
  { href: "/admin", label: "Overview", icon: LayoutDashboard },
  { href: "/admin/users", label: "Users", icon: Users },
  { href: "/admin/builds", label: "Builds", icon: Hammer },
  { href: "/admin/projects", label: "Projects", icon: FolderOpen },
  { href: "/admin/billing", label: "Billing", icon: CreditCard },
  { href: "/admin/storage", label: "Storage", icon: HardDrive },
  { href: "/admin/announcements", label: "Announcements", icon: Bell },
  { href: "/admin/audit-logs", label: "Audit Logs", icon: FileText },
  { href: "/admin/github", label: "GitHub", icon: Github },
  { href: "/admin/api-keys", label: "API Keys", icon: Key },
  { href: "/admin/settings", label: "Settings", icon: Settings },
];
export default function AdminSidebar() {
  const pathname = usePathname();
  return (
    <aside className="w-60 bg-gray-900 border-r border-gray-800 flex flex-col">
      <div className="p-5 border-b border-gray-800">
        <p className="text-xs text-indigo-400 font-semibold uppercase tracking-wide mb-1">Admin Panel</p>
        <h1 className="text-lg font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">ForgeX Studio</h1>
      </div>
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        {links.map(({ href, label, icon: Icon }) => {
          const active = pathname === href || (href !== "/admin" && pathname.startsWith(href));
          return (
            <Link key={href} href={href} className={`flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm font-medium transition-colors ${active ? "bg-indigo-600/20 text-indigo-400 border border-indigo-500/20" : "text-gray-400 hover:text-white hover:bg-gray-800"}`}>
              <Icon className="w-4 h-4" />{label}
            </Link>
          );
        })}
      </nav>
      <div className="p-3 border-t border-gray-800">
        <Link href="/dashboard" className="flex items-center gap-2 text-xs text-gray-500 hover:text-white transition-colors px-3 py-2">← Back to App</Link>
      </div>
    </aside>
  );
}
