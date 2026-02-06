import { create } from "zustand";

type ViewMode = "kanban" | "table";

interface DashboardState {
  applicationView: ViewMode;
  setApplicationView: (mode: ViewMode) => void;
}

export const useDashboardStore = create<DashboardState>((set) => ({
  applicationView: "kanban",
  setApplicationView: (mode) => set({ applicationView: mode })
}));
