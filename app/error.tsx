"use client";
import { useEffect } from "react";
import Link from "next/link";
export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  useEffect(() => { console.error(error); }, [error]);
  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-6">
      <div className="text-center max-w-md">
        <div className="text-6xl mb-6">⚠️</div>
        <h1 className="text-2xl font-bold text-white mb-2">Something went wrong</h1>
        <p className="text-gray-400 text-sm mb-8">{error.message}</p>
        <div className="flex items-center justify-center gap-3">
          <button onClick={reset} className="bg-indigo-600 hover:bg-indigo-500 text-white font-medium px-5 py-2.5 rounded-lg transition-colors text-sm">Try again</button>
          <Link href="/dashboard" className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white font-medium px-5 py-2.5 rounded-lg transition-colors text-sm">Dashboard</Link>
        </div>
      </div>
    </div>
  );
}
