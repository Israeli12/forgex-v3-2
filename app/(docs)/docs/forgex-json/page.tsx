import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CodeBlock from "@/components/shared/CodeBlock";

const FULL_EXAMPLE = `{
  "appId": "com.yourname.snakegame",
  "appName": "Snake Game",
  "version": "1.0.0",
  "versionCode": 1,
  "buildType": "apk",
  "minSdkVersion": 22,
  "targetSdkVersion": 34,
  "orientation": "portrait",
  "backgroundColor": "#000000",
  "fullscreen": true,
  "allowHttp": false,
  "icon": "./assets/icon.png",
  "splash": "./assets/splash.png",
  "splashDuration": 2000,
  "statusBar": {
    "color": "#000000",
    "style": "dark"
  },
  "permissions": [
    "INTERNET",
    "VIBRATE"
  ],
  "plugins": [
    "@capacitor/haptics",
    "@capacitor/preferences"
  ],
  "allowNavigation": [
    "https://api.mysite.com"
  ]
}`;

const ZIP_STRUCTURE = `my-game.zip
├── index.html          ← required
├── style.css
├── app.js
├── forgex.json         ← required
└── assets/
    ├── icon.png        ← 1024×1024
    └── splash.png      ← 2732×2732`;

const nav = [
  { slug: "getting-started", label: "Getting Started" },
  { slug: "forgex-json", label: "forgex.json Reference" },
  { slug: "api-reference", label: "API Reference" },
  { slug: "github-setup", label: "GitHub Setup" },
];

const fields = [
  { field: "appId", type: "string", required: true, desc: "Reverse domain app ID. Cannot change after publishing. e.g. com.yourname.app" },
  { field: "appName", type: "string", required: true, desc: "Display name shown on device home screen" },
  { field: "version", type: "string", required: true, desc: "Human-readable version e.g. 1.0.0" },
  { field: "versionCode", type: "integer", required: true, desc: "Integer version — must increment on every Play Store release" },
  { field: "buildType", type: '"apk" | "aab"', required: true, desc: "apk for direct install, aab for Play Store" },
  { field: "minSdkVersion", type: "integer", required: false, desc: "Minimum Android API level. Default: 22 (Android 5.1)" },
  { field: "targetSdkVersion", type: "integer", required: false, desc: "Target Android API level. Default: 34 (Android 14)" },
  { field: "orientation", type: '"portrait" | "landscape" | "any"', required: false, desc: "Screen orientation. Default: portrait" },
  { field: "backgroundColor", type: "string", required: false, desc: "Hex color for background and WebView. Default: #ffffff" },
  { field: "fullscreen", type: "boolean", required: false, desc: "Hide status bar and navigation bar. Default: false" },
  { field: "allowHttp", type: "boolean", required: false, desc: "Allow non-HTTPS content. Default: false" },
  { field: "icon", type: "string", required: false, desc: "Path to 1024×1024 PNG icon relative to ZIP root" },
  { field: "splash", type: "string", required: false, desc: "Path to 2732×2732 PNG splash screen relative to ZIP root" },
  { field: "splashDuration", type: "integer", required: false, desc: "Splash screen display time in ms. Default: 2000" },
  { field: "statusBar.color", type: "string", required: false, desc: "Status bar background color (hex)" },
  { field: "statusBar.style", type: '"dark" | "light"', required: false, desc: "Status bar icon color. dark = dark icons on light bg" },
  { field: "permissions", type: "string[]", required: false, desc: "Android permission names e.g. INTERNET, CAMERA" },
  { field: "plugins", type: "string[]", required: false, desc: "Capacitor plugin npm package names" },
  { field: "allowNavigation", type: "string[]", required: false, desc: "External URLs your WebView is allowed to open" },
];

export default function ForgeXJsonDocsPage() {
  return (
    <div className="flex min-h-screen bg-gray-950">
      <aside className="w-56 bg-gray-900 border-r border-gray-800 p-5 sticky top-0 h-screen shrink-0">
        <Link href="/dashboard" className="flex items-center gap-2 text-xs text-gray-500 hover:text-white mb-6 transition-colors"><ArrowLeft className="w-3.5 h-3.5" />Back to App</Link>
        <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold mb-3">Documentation</p>
        <nav className="space-y-1">
          {nav.map(({ slug, label }) => (
            <Link key={slug} href={`/docs/${slug}`} className={`block px-3 py-2 rounded-lg text-sm transition-colors ${"forgex-json" === slug ? "bg-indigo-600/20 text-indigo-400" : "text-gray-400 hover:text-white hover:bg-gray-800"}`}>{label}</Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-10 max-w-3xl space-y-10">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">forgex.json Reference</h1>
          <p className="text-gray-400">The config file that tells ForgeX how to build and package your HTML/CSS/JS app.</p>
        </div>

        <div>
          <h2 className="text-xl font-bold text-white mb-4">ZIP Structure</h2>
          <CodeBlock code={ZIP_STRUCTURE} language="text" />
        </div>

        <div>
          <h2 className="text-xl font-bold text-white mb-4">Full Example</h2>
          <CodeBlock code={FULL_EXAMPLE} language="json" />
        </div>

        <div>
          <h2 className="text-xl font-bold text-white mb-4">All Fields</h2>
          <div className="bg-gray-900 border border-gray-800 rounded-xl overflow-hidden">
            <div className="grid grid-cols-4 px-4 py-3 border-b border-gray-800 text-xs text-gray-500 font-medium uppercase tracking-wide">
              <span>Field</span><span>Type</span><span className="text-center">Required</span><span className="col-span-1">Description</span>
            </div>
            <div className="divide-y divide-gray-800">
              {fields.map(({ field, type, required, desc }) => (
                <div key={field} className="grid grid-cols-4 px-4 py-3 items-start gap-2">
                  <code className="text-xs text-indigo-400 font-mono">{field}</code>
                  <code className="text-xs text-gray-400 font-mono">{type}</code>
                  <div className="text-center">{required ? <span className="text-xs text-red-400 font-bold">✕ Yes</span> : <span className="text-xs text-gray-600">No</span>}</div>
                  <p className="text-xs text-gray-400">{desc}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-indigo-600/10 border border-indigo-500/20 rounded-xl p-5">
          <p className="text-sm font-semibold text-indigo-400 mb-2">💡 Don&apos;t want to write this manually?</p>
          <p className="text-sm text-gray-400">Use the <Link href="/projects/new/html" className="text-indigo-400 underline underline-offset-2">ForgeX Config Form</Link> to fill in your app details and download a ready-made forgex.json.</p>
        </div>
      </main>
    </div>
  );
}
