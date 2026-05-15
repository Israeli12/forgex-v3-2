import Link from "next/link";
export default function DocsPage() {
  return (
    <div className="max-w-none">
      <h1 className="text-3xl font-bold text-white mb-2">Getting Started with ForgeX Studio</h1>
      <p className="text-gray-400 mb-8">Build Android APKs from anywhere in minutes</p>
      <div className="space-y-8">
        {[
          { step: "1", title: "Create an Account", desc: "Sign up at ForgeX Studio using your email or GitHub account. The free plan gives you 10 builds per month with no credit card required." },
          { step: "2", title: "Create a Project", desc: "Connect your GitHub repo or upload your project as a ZIP file. We auto-detect your framework automatically." },
          { step: "3", title: "Connect GitHub Actions", desc: "Go to Settings → GitHub Connection and paste your Personal Access Token with repo and workflow scopes." },
          { step: "4", title: "Add Workflow Files", desc: "Copy the workflow YAML files from ForgeX into your repo at .github/workflows/flutter-apk.yml" },
          { step: "5", title: "Trigger Your First Build", desc: "Go to your project page, select APK or AAB, choose your branch and hit Build. Watch the logs stream live and download your APK when done. 🔥" },
        ].map(({ step, title, desc }) => (
          <section key={step}>
            <h2 className="text-xl font-semibold text-white mb-3">{step}. {title}</h2>
            <p className="text-gray-400 text-sm leading-relaxed">{desc}</p>
          </section>
        ))}
        <div className="flex gap-3 pt-4">
          <Link href="/signup" className="bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors">Start Building Free</Link>
          <Link href="/docs/github-setup" className="bg-gray-800 hover:bg-gray-700 border border-gray-700 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors">GitHub Setup Guide →</Link>
        </div>
      </div>
    </div>
  );
}
