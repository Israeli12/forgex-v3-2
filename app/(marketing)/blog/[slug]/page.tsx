import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CodeBlock from "@/components/shared/CodeBlock";

const POSTS: Record<string, { title: string; date: string; readTime: string; category: string; content: React.ReactNode }> = {
  "why-we-built-forgex": {
    title: "Why We Built ForgeX Studio",
    date: "May 2025", readTime: "4 min", category: "Product",
    content: (
      <div className="space-y-5 text-gray-300 leading-relaxed">
        <p>Building a Flutter app should end with shipping it — not with a 3-hour fight against Android Studio, Java versions, and keystore files that only work on Mac.</p>
        <p>We built ForgeX Studio because we were tired of telling developers in Uganda, Nigeria, and across Africa that CI/CD for mobile apps "requires a Mac". That's a $2,000 pay-to-play gate that shouldn't exist.</p>
        <p>ForgeX wraps GitHub Actions into a clean UI. You upload your project or connect your repo, pick APK or AAB, and we handle the rest — keystore signing, build toolchains, artifact storage. All of it.</p>
        <p>We started with Flutter and React Native. Cordova, Ionic, and Capacitor came next. Windows builds are on the roadmap. If it compiles on a CI machine, it'll compile on ForgeX.</p>
        <p className="text-indigo-400 font-medium">Build anywhere. Ship everywhere.</p>
      </div>
    ),
  },
  "flutter-ci-without-mac": {
    title: "Flutter CI Without a Mac",
    date: "April 2025", readTime: "8 min", category: "Tutorial",
    content: (
      <div className="space-y-5 text-gray-300 leading-relaxed">
        <p>If you're building a Flutter app and don't own a Mac, generating a signed APK has historically been a nightmare. Here's the good news: GitHub Actions runs on Ubuntu, and that's all you need.</p>
        <h2 className="text-lg font-semibold text-white">The Workflow</h2>
        <CodeBlock language="yaml" code={`name: Build APK\non: workflow_dispatch\njobs:\n  build:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - uses: subosito/flutter-action@v2\n        with:\n          flutter-version: '3.19.0'\n      - run: flutter pub get\n      - run: flutter build apk --release`} />
        <p>ForgeX generates and manages this workflow for you automatically. You just pick your Flutter version and hit Build.</p>
        <p>Signing is handled via secrets injected at build time — your keystore never leaves ForgeX's encrypted secret store.</p>
      </div>
    ),
  },
  "react-native-apk-guide": {
    title: "React Native APK: The Easy Way",
    date: "March 2025", readTime: "6 min", category: "Tutorial",
    content: (
      <div className="space-y-5 text-gray-300 leading-relaxed">
        <p>React Native APK builds require Node, Java, Android SDK, Gradle — and making them all agree with each other. ForgeX pre-configures all of this on its build runners.</p>
        <h2 className="text-lg font-semibold text-white">What ForgeX Does For You</h2>
        <ul className="list-disc list-inside space-y-2 text-sm text-gray-400"><li>Installs Node 20 + Java 17</li><li>Configures Android SDK (API 34)</li><li>Runs <code className="text-indigo-400">cd android && ./gradlew assembleRelease</code></li><li>Signs with your keystore</li><li>Uploads APK to R2 and gives you a download link</li></ul>
        <p>Connect your repo, pick React Native as your framework, and trigger your first build. That's it.</p>
      </div>
    ),
  },
};

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = POSTS[params.slug];
  if (!post) notFound();
  const categoryColors: Record<string, string> = { Product: "bg-indigo-500/10 text-indigo-400", Tutorial: "bg-green-500/10 text-green-400" };
  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-3xl mx-auto px-6 py-16">
        <Link href="/blog" className="flex items-center gap-2 text-gray-500 hover:text-white text-sm mb-10 transition-colors"><ArrowLeft className="w-4 h-4" />All Posts</Link>
        <div className="flex items-center gap-3 mb-4">
          <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${categoryColors[post.category] || ""}`}>{post.category}</span>
          <span className="text-xs text-gray-600">{post.date} · {post.readTime} read</span>
        </div>
        <h1 className="text-4xl font-bold text-white mb-10">{post.title}</h1>
        <article className="prose-sm">{post.content}</article>
      </div>
    </div>
  );
}
