import { create } from "zustand";
import { persist } from "zustand/middleware";
import { createRound32Matches, defaultGroupMatches } from "./logic/tournament";
import type { Match } from "./types";

type PredictionStore = {
  groupMatches: Match[];
  knockoutMatches: Match[];
  knockoutGenerated: boolean;
  setGroupScore: (id: string, homeScore?: number, awayScore?: number) => void;
  setKnockoutScore: (id: string, homeScore?: number, awayScore?: number, penaltyWinnerId?: string) => void;
  generateRound32: () => void;
  reset: () => void;
};

export const usePredictionStore = create<PredictionStore>()(
  persist(
    (set) => ({
      groupMatches: defaultGroupMatches(),
      knockoutMatches: [],
      knockoutGenerated: false,
      setGroupScore: (id, homeScore, awayScore) =>
        set((state) => ({
          groupMatches: state.groupMatches.map((match) =>
            match.id === id ? { ...match, homeScore, awayScore } : match
          ),
          knockoutMatches: [],
          knockoutGenerated: false
        })),
      setKnockoutScore: (id, homeScore, awayScore, penaltyWinnerId) =>
        set((state) => {
          const existing = state.knockoutMatches.some((match) => match.id === id);
          return {
            knockoutMatches: existing
              ? state.knockoutMatches.map((match) =>
                  match.id === id ? { ...match, homeScore, awayScore, penaltyWinnerId } : match
                )
              : [...state.knockoutMatches, { id, homeScore, awayScore, penaltyWinnerId }]
          };
        }),
      generateRound32: () =>
        set((state) => ({
          knockoutMatches: createRound32Matches(state.groupMatches),
          knockoutGenerated: true
        })),
      reset: () => set({ groupMatches: defaultGroupMatches(), knockoutMatches: [], knockoutGenerated: false })
    }),
    {
      name: "wc2026-predictions",
      version: 3,
      migrate: () => ({
        groupMatches: defaultGroupMatches(),
        knockoutMatches: [],
        knockoutGenerated: false
      })
    }
  )
);
