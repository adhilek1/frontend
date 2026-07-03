export type Stage =
  | "round32"
  | "round16"
  | "quarter"
  | "semi"
  | "final";

export type Team = {
  id: string;
  name: string;
  group: string;
  flagCode: string;
  flagEmoji: string;
  flagUrl: string;
  keyPlayers: string[];
  description: string;
};

export type Group = {
  id: string;
  teams: Team[];
};

export type Match = {
  id: string;
  label?: string;
  groupId?: string;
  homeId?: string;
  awayId?: string;
  homeScore?: number;
  awayScore?: number;
  penaltyWinnerId?: string;
  stage?: Stage;
};

export type Standing = {
  team: Team;
  played: number;
  wins: number;
  draws: number;
  losses: number;
  goalsFor: number;
  goalsAgainst: number;
  goalDifference: number;
  points: number;
};
