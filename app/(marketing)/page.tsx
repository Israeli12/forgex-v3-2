import Link from "next/link";
import { Hammer, Zap, Globe, Upload, Github, Package } from "lucide-react";
const features = [
  { icon: Hammer, title: "Build APK & AAB", desc: "Full Android builds powered by GitHub Actions. No Mac, no local setup needed." },
  { icon: Upload, title: "ZIP Upload", desc: "No GitHub? No problem. Upload your project as a ZIP and we handle the rest." },
  { icon: Github, title: "GitHub Integration", desc: "Connect your repo and trigger builds automatically on every push." },
  { icon: Zap, title: "Lightning Fast", desc: "Most apps build in under 5 minutes on GitHub Actions runners." },
  { icon: Globe, title: "Browser Emulator", desc: "Preview your app live in the browser inside a device frame. No phone needed." },
  { icon: Package, title: "Artifact Storage", desc: "All your APKs stored securely on Cloudflare R2. Download anytime." },
];
const frameworks = [{ icon: "🐦", name: "Flutter" }, { icon: "⚛️", name: "React Native" }, { icon: "📱", name: "Cordova" }, { icon: "⚡", name: "Ionic" }, { icon: "🔋", name: "Capacitor" }];
export default function LandingPage() {
  return (
    <div className="max-w-6xl mx-auto px-6">
      <div className="text-center py-24">
        <div className="inline-flex items-center gap-2 bg-indigo-600/20 border border-indigo-500/30 text-indigo-400 text-xs font-medium px-4 py-2 rounded-full mb-6"><Zap className="w-3 h-3" />Build Android apps from anywhere</div>
        <h1 className="text-5xl md:text-7xl font-bold text-white leading-tight mb-6">Build Android Apps <span className="bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">Without a PC</span></h1>
        <p className="text-xl text-gray-400 max-w-2xl mx-auto mb-10">ForgeX Studio turns your GitHub repo or ZIP file into a signed APK using GitHub Actions. No local setup. No Mac required.</p>
        <div className="flex items-center justify-center gap-4">
          <Link href="/signup" className="bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors text-lg">Start Building Free</Link>
          <Link href="/docs" className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white font-medium px-8 py-3.5 rounded-xl transition-colors text-lg">View Docs</Link>
        </div>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-4 mb-24">
        {frameworks.map((f) => (<div key={f.name} className="flex items-center gap-2 bg-gray-900 border border-gray-800 rounded-xl px-5 py-3"><span className="text-xl">{f.icon}</span><span className="text-sm font-medium text-white">{f.name}</span></div>))}
      </div>
      <div className="mb-24">
        <h2 className="text-3xl font-bold text-white text-center mb-4">Everything you need to ship</h2>
        <p className="text-gray-400 text-center mb-12">A complete build platform built for mobile developers</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map(({ icon: Icon, title, desc }) => (<div key={title} className="bg-gray-900 border border-gray-800 rounded-xl p-6 hover:border-indigo-500/50 transition-colors"><div className="w-10 h-10 bg-indigo-600/20 rounded-lg flex items-center justify-center mb-4"><Icon className="w-5 h-5 text-indigo-400" /></div><h3 className="font-semibold text-white mb-2">{title}</h3><p className="text-sm text-gray-500">{desc}</p></div>))}
        </div>
      </div>
      <div className="bg-gradient-to-r from-indigo-600/20 to-purple-600/20 border border-indigo-500/20 rounded-2xl p-12 text-center mb-24">
        <h2 className="text-3xl font-bold text-white mb-4">Ready to build your first APK?</h2>
        <p className="text-gray-400 mb-8">Free plan includes 10 builds per month. No credit card required.</p>
        <Link href="/signup" className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white font-semibold px-8 py-3.5 rounded-xl transition-colors"><Hammer className="w-5 h-5" />Get Started Free</Link>
      </div>
    </div>
  );
}
