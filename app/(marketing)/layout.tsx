import Link from "next/link";
export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-950">
      <nav className="border-b border-gray-800 px-6 py-4">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <Link href="/" className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">ForgeX Studio</Link>
          <div className="flex items-center gap-6">
            <Link href="/features" className="text-sm text-gray-400 hover:text-white transition-colors">Features</Link>
            <Link href="/pricing" className="text-sm text-gray-400 hover:text-white transition-colors">Pricing</Link>
            <Link href="/docs" className="text-sm text-gray-400 hover:text-white transition-colors">Docs</Link>
            <Link href="/login" className="text-sm text-gray-400 hover:text-white transition-colors">Login</Link>
            <Link href="/signup" className="text-sm bg-indigo-600 hover:bg-indigo-500 text-white px-4 py-2 rounded-lg transition-colors">Get Started Free</Link>
          </div>
        </div>
      </nav>
      {children}
      <footer className="border-t border-gray-800 py-10 mt-20">
        <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">© 2026 ForgeX Studio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link href="/pricing" className="text-sm text-gray-500 hover:text-white">Pricing</Link>
            <Link href="/docs" className="text-sm text-gray-500 hover:text-white">Docs</Link>
            <Link href="/changelog" className="text-sm text-gray-500 hover:text-white">Changelog</Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
