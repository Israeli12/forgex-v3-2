import Link from "next/link";
export default function NotFoundPage() {
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6">
      <div className="text-center">
        <div className="text-8xl mb-6">🔨</div>
        <h1 className="text-4xl font-bold text-white mb-2">404</h1>
        <p className="text-gray-400 mb-8">This page doesn't exist</p>
        <Link href="/dashboard" className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-6 py-3 rounded-xl transition-colors">Back to Dashboard</Link>
      </div>
    </div>
  );
}
