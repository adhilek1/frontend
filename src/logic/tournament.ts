import { groupMatches, groups, teams } from "../data/teams";
import type { Match, Standing, Team } from "../types";

const byTeamId = new Map(teams.map((team) => [team.id, team]));

export function getTeam(teamId?: string) {
  return teamId ? byTeamId.get(teamId) : undefined;
}

export function scoreIsComplete(match: Match) {
  return typeof match.homeScore === "number" && typeof match.awayScore === "number";
}

export function isGroupPredictionComplete(matches: Match[]) {
  return matches.length === groupMatches.length && matches.every(scoreIsComplete);
}

function blankStanding(team: Team): Standing {
  return {
    team,
    played: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    goalDifference: 0,
    points: 0
  };
}

export function calculateGroupStandings(matches: Match[], groupId: string): Standing[] {
  const group = groups.find((item) => item.id === groupId);
  if (!group) return [];

  const table = new Map(group.teams.map((team) => [team.id, blankStanding(team)]));
  const groupOnly = matches.filter((match) => match.groupId === groupId && scoreIsComplete(match));

  for (const match of groupOnly) {
    const home = table.get(match.homeId ?? "");
    const away = table.get(match.awayId ?? "");
    if (!home || !away || match.homeScore === undefined || match.awayScore === undefined) continue;

    home.played += 1;
    away.played += 1;
    home.goalsFor += match.homeScore;
    home.goalsAgainst += match.awayScore;
    away.goalsFor += match.awayScore;
    away.goalsAgainst += match.homeScore;

    if (match.homeScore > match.awayScore) {
      home.wins += 1;
      away.losses += 1;
      home.points += 3;
    } else if (match.homeScore < match.awayScore) {
      away.wins += 1;
      home.losses += 1;
      away.points += 3;
    } else {
      home.draws += 1;
      away.draws += 1;
      home.points += 1;
      away.points += 1;
    }
  }

  return [...table.values()]
    .map((standing) => ({
      ...standing,
      goalDifference: standing.goalsFor - standing.goalsAgainst
    }))
    .sort(compareStandings);
}

export function compareStandings(a: Standing, b: Standing) {
  return (
    b.points - a.points ||
    b.goalDifference - a.goalDifference ||
    b.goalsFor - a.goalsFor ||
    a.team.name.localeCompare(b.team.name)
  );
}

export function getQualification(matches: Match[]) {
  const standings = groups.map((group) => ({
    groupId: group.id,
    table: calculateGroupStandings(matches, group.id)
  }));
  const automatic = standings.flatMap((group) => group.table.slice(0, 2));
  const thirdRank = standings
    .flatMap((group) => group.table.slice(2, 3).map((standing) => ({ ...standing, groupId: group.groupId })))
    .sort(compareStandings);
  const bestThird = thirdRank.slice(0, 8);

  return {
    standings,
    automatic,
    thirdRank,
    bestThird,
    qualified: [...automatic, ...bestThird].map((standing) => standing.team)
  };
}

function getGroupSlotTeam(standings: ReturnType<typeof getQualification>["standings"], slot: string) {
  const position = Number(slot.slice(0, 1)) - 1;
  const groupId = slot.slice(1);
  return standings.find((group) => group.groupId === groupId)?.table[position]?.team;
}

export function createRound32Matches(matches: Match[]): Match[] {
  if (!isGroupPredictionComplete(matches)) return [];

  const qualification = getQualification(matches);
  let thirdIndex = 0;
  const nextBestThird = () => qualification.bestThird[thirdIndex++]?.team;
  const teamFor = (slot: string) =>
    slot === "B3" ? nextBestThird() : getGroupSlotTeam(qualification.standings, slot);

  const schedule = [
    ["73", "2A", "2B"],
    ["74", "1E", "B3"],
    ["75", "1F", "2C"],
    ["76", "1C", "2F"],
    ["77", "1I", "B3"],
    ["78", "2E", "2I"],
    ["79", "1A", "B3"],
    ["80", "1L", "B3"],
    ["81", "1D", "B3"],
    ["82", "1G", "B3"],
    ["83", "2K", "2L"],
    ["84", "1H", "2J"],
    ["85", "1B", "B3"],
    ["86", "1J", "2H"],
    ["87", "1K", "2D"],
    ["88", "2G", "B3"]
  ];

  return schedule.map(([matchNo, homeSlot, awaySlot], index) => ({
    id: `r32-${index + 1}`,
    label: `Match ${matchNo}: ${homeSlot === "B3" ? "Best 3rd team" : homeSlot} vs ${
      awaySlot === "B3" ? "Best 3rd team" : awaySlot
    }`,
    stage: "round32",
    homeId: teamFor(homeSlot)?.id,
    awayId: teamFor(awaySlot)?.id
  }));
}

export function getMatchWinner(match?: Match) {
  if (!match) return undefined;
  if (!scoreIsComplete(match)) return undefined;
  if ((match.homeScore ?? 0) > (match.awayScore ?? 0)) return match.homeId;
  if ((match.homeScore ?? 0) < (match.awayScore ?? 0)) return match.awayId;
  return match.penaltyWinnerId;
}

const stageOrder = ["round32", "round16", "quarter", "semi", "final"] as const;
const stageSize = {
  round32: 16,
  round16: 8,
  quarter: 4,
  semi: 2,
  final: 1
};

export function buildKnockoutTree(knockout: Match[]) {
  const savedById = new Map(knockout.map((match) => [match.id, match]));
  const rounds: Record<string, Match[]> = {
    round32: []
  };
  rounds.round32 = knockout.filter((match) => match.stage === "round32");

  for (let i = 1; i < stageOrder.length; i += 1) {
    const stage = stageOrder[i];
    const previous = rounds[stageOrder[i - 1]];
    rounds[stage] = Array.from({ length: stageSize[stage] }, (_, index) => {
      const id = `${stage}-${index + 1}`;
      const saved = savedById.get(id);
      return {
        ...saved,
        id,
        stage,
        homeId: getMatchWinner(previous[index * 2]),
        awayId: getMatchWinner(previous[index * 2 + 1])
      };
    });
  }

  return rounds;
}

export function defaultGroupMatches() {
  return groupMatches.map((match) => ({ ...match }));
}
