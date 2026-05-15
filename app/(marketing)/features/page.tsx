import Link from "next/link";
import { Hammer, Upload, Github, Zap, Globe, Package, BarChart2, Key, Users } from "lucide-react";
const features = [
  { icon: Hammer, title: "APK + AAB Builds", desc: "Build release-ready Android APKs and AABs powered by GitHub Actions.", color: "text-indigo-400", bg: "bg-indigo-600/20" },
  { icon: Upload, title: "ZIP Upload", desc: "No GitHub? Upload your project as a ZIP and we auto-detect the framework.", color: "text-purple-400", bg: "bg-purple-600/20" },
  { icon: Github, title: "GitHub Integration", desc: "Connect any GitHub repo and trigger builds via the dashboard or API.", color: "text-blue-400", bg: "bg-blue-600/20" },
  { icon: Globe, title: "Browser Emulator", desc: "Preview your app live in the browser inside a real device frame.", color: "text-green-400", bg: "bg-green-600/20" },
  { icon: Zap, title: "Realtime Build Logs", desc: "Watch your build logs stream live as it happens.", color: "text-yellow-400", bg: "bg-yellow-600/20" },
  { icon: Package, title: "Artifact Storage", desc: "Every APK and AAB stored securely on Cloudflare R2.", color: "text-orange-400", bg: "bg-orange-600/20" },
  { icon: BarChart2, title: "Build Analytics", desc: "Track success rates, build duration trends, and usage.", color: "text-pink-400", bg: "bg-pink-600/20" },
  { icon: Key, title: "API Access", desc: "Trigger builds programmatically using API keys.", color: "text-cyan-400", bg: "bg-cyan-600/20" },
  { icon: Users, title: "Team Collaboration", desc: "Invite team members, share projects and builds.", color: "text-rose-400", bg: "bg-rose-600/20" },
];
export default function FeaturesPage() {
  return (
    <div className="max-w-6xl mx-auto px-6 py-20">
      <div className="text-center mb-16"><h1 className="text-4xl font-bold text-white mb-4">Everything You Need To Ship Android Apps</h1><p className="text-gray-400 text-lg max-w-2xl mx-auto">A complete build platform. No local setup, no Mac required.</p></div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
        {features.map(({ icon: Icon, title, desc, color, bg }) => (<div key={title} className="bg-gray-900 border border-gray-800 hover:border-gray-700 rounded-2xl p-6 transition-colors"><div className={`w-12 h-12 ${bg} rounded-xl flex items-center justify-center mb-4`}><Icon className={`w-6 h-6 ${color}`} /></div><h3 className="font-semibold text-white mb-2">{title}</h3><p className="text-sm text-gray-500 leading-relaxed">{desc}</p></div>))}
      </div>
      <div className="text-center"><Link href="/signup" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-4 rounded-xl transition-colors text-lg"><Hammer className="w-5 h-5" />Start Building Free</Link></div>
    </div>
  );
}
