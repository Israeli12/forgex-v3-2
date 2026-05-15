import Link from "next/link";
const docLinks = [
  { href: "/docs", label: "Getting Started" },
  { href: "/docs/github-setup", label: "GitHub Setup" },
  { href: "/docs/zip-upload", label: "ZIP Upload" },
  { href: "/docs/flutter", label: "Flutter Builds" },
  { href: "/docs/react-native", label: "React Native Builds" },
  { href: "/docs/api", label: "API Reference" },
];
export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-950">
      <nav className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">ForgeX Studio</Link>
          <Link href="/dashboard" className="text-sm bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg transition-colors">Go to App</Link>
        </div>
      </nav>
      <div className="max-w-6xl mx-auto px-6 py-12 flex gap-12">
        <aside className="w-52 shrink-0">
          <p className="text-xs text-gray-500 font-semibold uppercase tracking-wide mb-3">Documentation</p>
          <nav className="space-y-1">
            {docLinks.map(({ href, label }) => (<Link key={href} href={href} className="block text-sm text-gray-400 hover:text-white py-1.5 transition-colors">{label}</Link>))}
          </nav>
        </aside>
        <main className="flex-1 min-w-0">{children}</main>
      </div>
    </div>
  );
}
