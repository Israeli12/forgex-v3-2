import { Github, Star, GitFork, Lock } from "lucide-react";
interface Repo { full_name: string; description?: string; stargazers_count: number; forks_count: number; private: boolean; default_branch: string; }
interface Props { repo: Repo; onSelect?: (repo: Repo) => void; selected?: boolean; }
export default function RepoCard({ repo, onSelect, selected = false }: Props) {
  return (
    <button onClick={() => onSelect?.(repo)} className={`w-full text-left p-4 rounded-xl border transition-all ${selected ? "border-indigo-500 bg-indigo-600/10" : "border-gray-800 bg-gray-900 hover:border-indigo-500/40"}`}>
      <div className="flex items-start justify-between gap-2">
        <div className="flex items-center gap-2"><Github className="w-4 h-4 text-gray-400 shrink-0" /><p className="text-sm font-medium text-white">{repo.full_name}</p>{repo.private && <Lock className="w-3 h-3 text-gray-500" />}</div>
        <span className="text-xs text-gray-500 bg-gray-800 px-2 py-0.5 rounded shrink-0">{repo.default_branch}</span>
      </div>
      {repo.description && <p className="text-xs text-gray-500 mt-2 line-clamp-2">{repo.description}</p>}
      <div className="flex items-center gap-4 mt-3 text-xs text-gray-600">
        <span className="flex items-center gap-1"><Star className="w-3 h-3" />{repo.stargazers_count}</span>
        <span className="flex items-center gap-1"><GitFork className="w-3 h-3" />{repo.forks_count}</span>
      </div>
    </button>
  );
}
