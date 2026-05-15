"use client";
import Link from "next/link";
import { Github, Upload, Globe, ArrowRight } from "lucide-react";

export default function NewProjectWizard() {
  const options = [
    {
      href: "/projects/new/github",
      icon: Github,
      title: "Connect GitHub",
      desc: "Connect a GitHub repo and build on every push.",
      label: "Connect repo",
      badge: null,
    },
    {
      href: "/projects/new/upload",
      icon: Upload,
      title: "Upload ZIP",
      desc: "Upload Flutter, React Native, Ionic or Capacitor project as a ZIP.",
      label: "Upload ZIP",
      badge: null,
    },
    {
      href: "/projects/new/html",
      icon: Globe,
      title: "HTML / CSS / JS App",
      desc: "Upload a web project. ForgeX wraps it in Capacitor and builds a signed APK or AAB.",
      label: "Upload web project",
      badge: "🌐 New",
    },
  ];

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white">New Project</h1>
        <p className="text-gray-400 text-sm mt-1">Choose how you want to import your app</p>
      </div>
      <div className="flex flex-col gap-4">
        {options.map(({ href, icon: Icon, title, desc, label, badge }) => (
          <Link key={href} href={href}
            className="group bg-gray-900 border border-gray-800 hover:border-indigo-500/50 rounded-xl p-6 transition-all flex items-center gap-5">
            <div className="w-12 h-12 bg-gray-800 rounded-xl flex items-center justify-center shrink-0 group-hover:bg-indigo-600/20 transition-colors">
              <Icon className="w-6 h-6 text-white" />
            </div>
            <div className="flex-1">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="font-semibold text-white">{title}</h3>
                {badge && <span className="text-xs bg-indigo-600/20 text-indigo-400 border border-indigo-500/20 px-2 py-0.5 rounded-full">{badge}</span>}
              </div>
              <p className="text-sm text-gray-500">{desc}</p>
            </div>
            <span className="flex items-center gap-1 text-sm text-indigo-400 group-hover:gap-2 transition-all shrink-0">
              {label} <ArrowRight className="w-4 h-4" />
            </span>
          </Link>
        ))}
      </div>
    </div>
  );
}
