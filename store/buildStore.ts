import { create } from "zustand";
interface Build { id: string; status: string; build_type: string; branch: string; triggered_at: string; project_id: string; logs?: string; apk_url?: string; error_message?: string; duration_seconds?: number; }
interface BuildStore { builds: Build[]; activeBuildId: string | null; setBuilds: (builds: Build[]) => void; updateBuild: (id: string, updates: Partial<Build>) => void; setActiveBuildId: (id: string | null) => void; addBuild: (build: Build) => void; }
export const useBuildStore = create<BuildStore>((set) => ({
  builds: [], activeBuildId: null,
  setBuilds: (builds) => set({ builds }),
  updateBuild: (id, updates) => set((state) => ({ builds: state.builds.map((b) => b.id === id ? { ...b, ...updates } : b) })),
  addBuild: (build) => set((state) => ({ builds: [build, ...state.builds] })),
  setActiveBuildId: (id) => set({ activeBuildId: id }),
}));
