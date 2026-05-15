import Link from "next/link";
export default function Footer() {
  return (
    <footer className="border-t border-gray-800 bg-gray-900 mt-auto">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div>
          <p className="text-sm font-semibold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">ForgeX Studio</p>
          <p className="text-xs text-gray-600 mt-0.5">© {new Date().getFullYear()} Dukestar Developers. All rights reserved.</p>
        </div>
        <div className="flex items-center gap-6 text-xs text-gray-500">
          <Link href="/docs" className="hover:text-white transition-colors">Docs</Link>
          <Link href="/changelog" className="hover:text-white transition-colors">Changelog</Link>
          <a href="https://github.com" target="_blank" rel="noopener noreferrer" className="hover:text-white transition-colors">GitHub</a>
          <a href="mailto:support@forgex.dev" className="hover:text-white transition-colors">Support</a>
        </div>
      </div>
    </footer>
  );
}
