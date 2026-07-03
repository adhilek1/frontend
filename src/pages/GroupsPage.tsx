import { memo, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import Flag from "../components/Flag";
import MatchScore from "../components/MatchScore";
import StandingTable from "../components/StandingTable";
import { groups } from "../data/teams";
import { calculateGroupStandings, getQualification, isGroupPredictionComplete, scoreIsComplete } from "../logic/tournament";
import { usePredictionStore } from "../store";
import type { Group, Match, Standing } from "../types";

type GroupCardProps = {
  group: Group;
  matches: Match[];
  standings: Standing[];
  bestThirdIds: Set<string>;
  onScoreChange: (id: string, home?: number, away?: number) => void;
};

const GroupCard = memo(function GroupCard({ group, matches, standings, bestThirdIds, onScoreChange }: GroupCardProps) {
  return (
    <article className="glass rounded-lg p-4 md:p-6">
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-2xl font-black">Group {group.id}</h2>
        <div className="flex -space-x-2">
          {group.teams.map((team) => (
            <span key={team.id} className="grid h-9 w-9 place-items-center rounded-full border border-navy bg-white p-1">
              <Flag team={team} imgClassName="h-5 w-7" />
            </span>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        {matches.map((match) => (
          <MatchScore key={match.id} match={match} onChange={(home, away) => onScoreChange(match.id, home, away)} />
        ))}
      </div>
      <div className="mt-5">
        <StandingTable standings={standings} bestThirdIds={bestThirdIds} />
      </div>
    </article>
  );
});

export default function GroupsPage() {
  const navigate = useNavigate();
  const { groupMatches, knockoutGenerated, setGroupScore, reset, generateRound32 } = usePredictionStore();
  const completeCount = useMemo(() => groupMatches.filter(scoreIsComplete).length, [groupMatches]);
  const groupsComplete = isGroupPredictionComplete(groupMatches);
  const qualification = useMemo(() => getQualification(groupMatches), [groupMatches]);
  const bestThirdIds = useMemo(() => new Set(qualification.bestThird.map((standing) => standing.team.id)), [qualification.bestThird]);
  const groupCards = useMemo(
    () =>
      groups.map((group) => ({
        group,
        matches: groupMatches.filter((match) => match.groupId === group.id),
        standings: calculateGroupStandings(groupMatches, group.id)
      })),
    [groupMatches]
  );

  const handleGenerateRound32 = () => {
    generateRound32();
    navigate("/knockout");
  };

  return (
    <section className="section">
      <div className="mb-8 flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-[.22em] text-trophy">Group Prediction</p>
          <h1 className="text-4xl font-black md:text-6xl">Predict all 72 group matches.</h1>
          <p className="mt-3 text-slate-300">{completeCount} of 72 scorelines entered.</p>
        </div>
        <div className="flex flex-wrap gap-3">
          {groupsComplete && (
            <button className="rounded-full border border-trophy bg-trophy/10 px-5 py-3 text-sm font-black text-trophy" type="button">
              Group Prediction Completed
            </button>
          )}
          {groupsComplete && !knockoutGenerated && (
            <button className="rounded-full bg-trophy px-5 py-3 text-sm font-black text-navy shadow-gold" onClick={handleGenerateRound32}>
              Generate Round of 32
            </button>
          )}
          {knockoutGenerated && (
            <button className="rounded-full bg-white px-5 py-3 text-sm font-black text-navy" onClick={() => navigate("/knockout")}>
              View Round of 32
            </button>
          )}
          <button className="rounded-full border border-white/15 px-5 py-3 text-sm font-bold hover:border-trophy" onClick={reset}>
            Reset Predictions
          </button>
        </div>
      </div>
      <div className="grid gap-6 xl:grid-cols-2">
        {groupCards.map(({ group, matches, standings }) => (
          <GroupCard
            key={group.id}
            group={group}
            matches={matches}
            standings={standings}
            bestThirdIds={bestThirdIds}
            onScoreChange={setGroupScore}
          />
        ))}
      </div>
      {groupsComplete && (
        <div className="mt-8 glass rounded-lg p-6">
          <h2 className="text-2xl font-black">Best third-place race</h2>
          <div className="mt-4 grid gap-3 md:grid-cols-2 lg:grid-cols-4">
            {qualification.thirdRank.map((standing, index) => (
              <div key={standing.team.id} className={`rounded-lg border p-3 ${index < 8 ? "border-trophy bg-trophy/10" : "border-white/10"}`}>
                <div className="font-bold"><Flag team={standing.team} label /></div>
                <div className="text-sm text-slate-300">
                  Group {standing.team.group} - {standing.points} pts, GD {standing.goalDifference}, GF {standing.goalsFor}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </section>
  );
}
