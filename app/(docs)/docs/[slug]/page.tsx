import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ExternalLink } from "lucide-react";
import CodeBlock from "@/components/shared/CodeBlock";

const DOCS: Record<string, { title: string; content: React.ReactNode }> = {
  "getting-started": {
    title: "Getting Started",
    content: (
      <div className="space-y-6">
        <p className="text-gray-300 leading-relaxed">ForgeX Studio lets you build Android APKs and AABs from Flutter, React Native, Cordova, Ionic, and Capacitor projects — directly from your browser. No local Android Studio, no Mac required.</p>
        <div><h2 className="text-lg font-semibold text-white mb-3">1. Create a Project</h2><p className="text-gray-400 text-sm leading-relaxed">Go to Projects → New Project. Choose to connect a GitHub repo or upload a ZIP file. Select your framework and give the project a name.</p></div>
        <div><h2 className="text-lg font-semibold text-white mb-3">2. Trigger a Build</h2><p className="text-gray-400 text-sm leading-relaxed">From your project page, click "New Build". Choose APK or AAB, select your branch, and hit Build. ForgeX dispatches to GitHub Actions and streams logs in real time.</p></div>
        <div><h2 className="text-lg font-semibold text-white mb-3">3. Download Artifacts</h2><p className="text-gray-400 text-sm leading-relaxed">When the build succeeds, your APK/AAB appears on the build page and in Artifacts. You can download directly or share via a time-limited link.</p></div>
      </div>
    ),
  },
  "api-reference": {
    title: "API Reference",
    content: (
      <div className="space-y-6">
        <p className="text-gray-300 leading-relaxed">The ForgeX Public API lets you trigger builds and download artifacts programmatically. Base URL: <code className="text-indigo-400">https://forgex.studio/api/v1</code></p>
        <div><h2 className="text-lg font-semibold text-white mb-3">Authentication</h2><p className="text-gray-400 text-sm mb-3">Pass your API key in the Authorization header:</p><CodeBlock code={`Authorization: Bearer fx_your_api_key`} language="http" /></div>
        <div><h2 className="text-lg font-semibold text-white mb-3">Trigger a Build</h2><CodeBlock code={`POST /api/v1/builds\n\n{\n  "project_id": "uuid",\n  "build_type": "apk",\n  "branch": "main"\n}`} language="json" /></div>
        <div><h2 className="text-lg font-semibold text-white mb-3">List Artifacts</h2><CodeBlock code={`GET /api/v1/artifacts?build_id=uuid`} language="http" /></div>
      </div>
    ),
  },
  "github-setup": {
    title: "GitHub Setup",
    content: (
      <div className="space-y-6">
        <p className="text-gray-300 leading-relaxed">ForgeX uses GitHub Actions to run your builds. Here's how to connect your account.</p>
        <div><h2 className="text-lg font-semibold text-white mb-3">Generate a Personal Access Token</h2><ol className="list-decimal list-inside text-sm text-gray-400 space-y-1"><li>Go to GitHub → Settings → Developer Settings → Personal Access Tokens → Tokens (classic)</li><li>Click "Generate new token"</li><li>Select scopes: <code className="text-indigo-400">repo</code>, <code className="text-indigo-400">workflow</code></li><li>Copy the token and paste it in Settings → GitHub Connection</li></ol></div>
        <div><h2 className="text-lg font-semibold text-white mb-3">Add Workflow Files</h2><p className="text-gray-400 text-sm mb-3">ForgeX automatically adds the required workflow files when you create a project. No manual setup needed.</p></div>
      </div>
    ),
  },
};

const nav = [
  { slug: "getting-started", label: "Getting Started" },
  { slug: "api-reference", label: "API Reference" },
  { slug: "github-setup", label: "GitHub Setup" },
];

export default function DocsPage({ params }: { params: { slug: string } }) {
  const doc = DOCS[params.slug];
  if (!doc) notFound();

  return (
    <div className="flex min-h-screen bg-gray-950">
      <aside className="w-56 bg-gray-900 border-r border-gray-800 p-5 sticky top-0 h-screen shrink-0">
        <Link href="/dashboard" className="flex items-center gap-2 text-xs text-gray-500 hover:text-white mb-6 transition-colors"><ArrowLeft className="w-3.5 h-3.5" />Back to App</Link>
        <p className="text-xs text-gray-600 uppercase tracking-wide font-semibold mb-3">Documentation</p>
        <nav className="space-y-1">
          {nav.map(({ slug, label }) => (
            <Link key={slug} href={`/docs/${slug}`} className={`block px-3 py-2 rounded-lg text-sm transition-colors ${params.slug === slug ? "bg-indigo-600/20 text-indigo-400" : "text-gray-400 hover:text-white hover:bg-gray-800"}`}>{label}</Link>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-10 max-w-3xl">
        <h1 className="text-3xl font-bold text-white mb-8">{doc.title}</h1>
        {doc.content}
      </main>
    </div>
  );
}
