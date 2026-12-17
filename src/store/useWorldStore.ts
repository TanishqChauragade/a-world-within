import { create } from 'zustand';
import { WorldLocation } from '@/data/worldData';

export type LightingMode = 'golden' | 'sunset' | 'midnight';

interface WorldState {
  activeWorld: 'physical' | 'mind';
  lighting: LightingMode;
  walkMode: boolean;
  tourMode: boolean;
  selected: WorldLocation | null;
  stamps: string[];
  showProfile: boolean;
  showPassport: boolean;
  setActiveWorld: (w: 'physical' | 'mind') => void;
  cycleLighting: () => void;
  toggleWalk: () => void;
  toggleTour: () => void;
  selectLocation: (loc: WorldLocation | null) => void;
  setShowProfile: (v: boolean) => void;
  setShowPassport: (v: boolean) => void;
}

export const useWorldStore = create<WorldState>((set) => ({
  activeWorld: 'physical',
  lighting: 'golden',
  walkMode: false,
  tourMode: false,
  selected: null,
  stamps: [],
  showProfile: false,
  showPassport: false,
  setActiveWorld: (activeWorld) => set({ activeWorld, selected: null, tourMode: false }),
  cycleLighting: () =>
    set((s) => ({
      lighting: s.lighting === 'golden' ? 'sunset' : s.lighting === 'sunset' ? 'midnight' : 'golden'
    })),
  toggleWalk: () => set((s) => ({ walkMode: !s.walkMode, tourMode: false })),
  toggleTour: () => set((s) => ({ tourMode: !s.tourMode, walkMode: false })),
  selectLocation: (loc) =>
    set((s) => ({
      selected: loc,
      stamps: loc && !s.stamps.includes(loc.id) ? [...s.stamps, loc.id] : s.stamps
    })),
  setShowProfile: (showProfile) => set({ showProfile }),
  setShowPassport: (showPassport) => set({ showPassport })
}));
