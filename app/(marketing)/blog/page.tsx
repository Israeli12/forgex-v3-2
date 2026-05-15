import Link from "next/link";
import { ArrowRight } from "lucide-react";

const POSTS = [
  { slug: "why-we-built-forgex", title: "Why We Built ForgeX Studio", excerpt: "Building Android apps shouldn't require a $2,000 MacBook and a 3-hour setup. Here's how we're fixing that.", date: "May 2025", category: "Product", readTime: "4 min" },
  { slug: "flutter-ci-without-mac", title: "Flutter CI Without a Mac", excerpt: "A complete guide to building and signing Flutter APKs using GitHub Actions — no local machine required.", date: "April 2025", category: "Tutorial", readTime: "8 min" },
  { slug: "react-native-apk-guide", title: "React Native APK: The Easy Way", excerpt: "From zero to a signed APK in under 5 minutes using ForgeX. No Android Studio, no headaches.", date: "March 2025", category: "Tutorial", readTime: "6 min" },
];

const categoryColors: Record<string, string> = { Product: "bg-indigo-500/10 text-indigo-400", Tutorial: "bg-green-500/10 text-green-400", Engineering: "bg-purple-500/10 text-purple-400" };

export default function BlogPage() {
  return (
    <div className="min-h-screen bg-gray-950">
      <div className="max-w-4xl mx-auto px-6 py-16">
        <div className="mb-12"><h1 className="text-4xl font-bold text-white mb-3">ForgeX Blog</h1><p className="text-gray-400">Product updates, tutorials, and engineering notes.</p></div>
        <div className="space-y-6">
          {POSTS.map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`} className="group block bg-gray-900 border border-gray-800 hover:border-indigo-500/40 rounded-2xl p-6 transition-all">
              <div className="flex items-center gap-3 mb-3">
                <span className={`text-xs font-medium px-2.5 py-0.5 rounded-full ${categoryColors[post.category] || categoryColors.Product}`}>{post.category}</span>
                <span className="text-xs text-gray-600">{post.date} · {post.readTime} read</span>
              </div>
              <h2 className="text-xl font-bold text-white group-hover:text-indigo-400 transition-colors mb-2">{post.title}</h2>
              <p className="text-gray-400 text-sm leading-relaxed mb-4">{post.excerpt}</p>
              <span className="flex items-center gap-1 text-sm text-indigo-400 group-hover:gap-2 transition-all">Read more <ArrowRight className="w-4 h-4" /></span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
