"use client";
import Link from "next/link";
import { Github, Upload, ArrowRight } from "lucide-react";
export default function NewProjectPage() {
  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div><h1 className="text-2xl font-bold text-white">New Project</h1><p className="text-gray-400 text-sm mt-1">Choose how you want to import your app</p></div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <Link href="/projects/new/github" className="group bg-gray-900 border border-gray-800 hover:border-indigo-500/50 rounded-xl p-6 transition-all">
          <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-600/20 transition-colors"><Github className="w-6 h-6 text-white" /></div>
          <h3 className="font-semibold text-white mb-2">Connect GitHub</h3>
          <p className="text-sm text-gray-500 mb-4">Connect your GitHub repo and build automatically</p>
          <span className="flex items-center gap-1 text-sm text-indigo-400 group-hover:gap-2 transition-all">Connect repo <ArrowRight className="w-4 h-4" /></span>
        </Link>
        <Link href="/projects/new/upload" className="group bg-gray-900 border border-gray-800 hover:border-indigo-500/50 rounded-xl p-6 transition-all">
          <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center mb-4 group-hover:bg-indigo-600/20 transition-colors"><Upload className="w-6 h-6 text-white" /></div>
          <h3 className="font-semibold text-white mb-2">Upload ZIP</h3>
          <p className="text-sm text-gray-500 mb-4">Upload your project as a ZIP file. Framework auto-detected.</p>
          <span className="flex items-center gap-1 text-sm text-indigo-400 group-hover:gap-2 transition-all">Upload ZIP <ArrowRight className="w-4 h-4" /></span>
        </Link>
      </div>
    </div>
  );
}
