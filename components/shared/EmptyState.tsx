import Link from "next/link";
interface Props { icon: React.ReactNode; title: string; description: string; action?: { label: string; href: string }; }
export default function EmptyState({ icon, title, description, action }: Props) {
  return (
    <div className="text-center py-20 bg-gray-900 border border-gray-800 rounded-xl">
      <div className="flex justify-center mb-4 text-gray-700">{icon}</div>
      <h3 className="text-white font-semibold mb-2">{title}</h3>
      <p className="text-gray-500 text-sm mb-6">{description}</p>
      {action && <Link href={action.href} className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-medium px-5 py-2.5 rounded-lg transition-colors">{action.label}</Link>}
    </div>
  );
}
