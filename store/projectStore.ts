import { create } from "zustand";
interface Project { id: string; name: string; framework: string; source: string; repo_url?: string; zip_url?: string; default_branch?: string; created_at: string; }
interface ProjectStore { projects: Project[]; selectedProject: Project | null; setProjects: (projects: Project[]) => void; setSelectedProject: (project: Project | null) => void; addProject: (project: Project) => void; removeProject: (id: string) => void; }
export const useProjectStore = create<ProjectStore>((set) => ({
  projects: [], selectedProject: null,
  setProjects: (projects) => set({ projects }),
  setSelectedProject: (project) => set({ selectedProject: project }),
  addProject: (project) => set((state) => ({ projects: [project, ...state.projects] })),
  removeProject: (id) => set((state) => ({ projects: state.projects.filter((p) => p.id !== id) })),
}));
