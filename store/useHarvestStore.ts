
import type { Holding, CapitalGains, CapitalGainsResponse } from "../src/types/index";
import { create } from "zustand";
interface HarvestState {
  
  capitalGains: CapitalGains | null;
  selected: Record<string, boolean>;
  loadingHoldings: boolean;
  loadingGains: boolean;
  showAll: boolean;
  holdings: Holding[];

  setHoldings: (data: Holding[]) => void;
  setCapitalGains: (data: CapitalGainsResponse) => void;
  setLoadingHoldings: (v: boolean) => void;
  setLoadingGains: (v: boolean) => void;
  toggleSelect: (key: string) => void;
  selectAll: () => void;
  deselectAll: () => void;
  setShowAll: (v: boolean) => void;
}

export const useHarvestStore = create<HarvestState>((set, get) => ({
  holdings: [],
  capitalGains: null,
  selected: {},
  loadingHoldings: true,
  loadingGains: true,
  showAll: false,

  setHoldings: (data) => set({ holdings: data, loadingHoldings: false }),
  setCapitalGains: (data) =>
    set({ capitalGains: data.capitalGains, loadingGains: false }),
  setLoadingHoldings: (v) => set({ loadingHoldings: v }),
  setLoadingGains: (v) => set({ loadingGains: v }),

  toggleSelect: (key) =>
    set((state) => ({
      selected: { ...state.selected, [key]: !state.selected[key] },
    })),

  selectAll: () => {
    const { holdings } = get();
    const all: Record<string, boolean> = {};
    holdings.forEach((h) => {
      all[`${h.coin}__${h.coinName}`] = true;
    });
    set({ selected: all });
  },

  deselectAll: () => set({ selected: {} }),

  setShowAll: (v) => set({ showAll: v }),
}));