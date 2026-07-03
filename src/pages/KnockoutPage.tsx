import { useEffect } from "react";
import trophy from "../assets/trophy-flags.jpg";
import Flag from "../components/Flag";
import MatchScore from "../components/MatchScore";
import { buildKnockoutTree, getMatchWinner, getTeam, isGroupPredictionComplete } from "../logic/tournament";
import { usePredictionStore } from "../store";

const labels: Record<string, string> = {
  round32: "Round of 32",
  round16: "Round of 16",
  quarter: "Quarter Final",
  semi: "Semi Final",
  final: "Final"
};

export default function KnockoutPage() {
  const { groupMatches, knockoutMatches, knockoutGenerated, generateRound32, setKnockoutScore } = usePredictionStore();
  const groupsComplete = isGroupPredictionComplete(groupMatches);
  const tree = buildKnockoutTree(knockoutGenerated ? knockoutMatches : []);
  const final = tree.final?.[0];
  const champion = getTeam(getMatchWinner(final));

  useEffect(() => {
    if (groupsComplete && !knockoutGenerated) {
      generateRound32();
    }
  }, [generateRound32, groupsComplete, knockoutGenerated]);

  return (
    <section className="section">
      <div className="mb-8 grid items-end gap-6 md:grid-cols-[1fr_auto]">
        <div>
          <p className="mb-2 text-sm font-bold uppercase tracking-[.22em] text-trophy">Knockout Bracket</p>
          <h1 className="text-4xl font-black md:text-6xl">No draws. Every winner moves.</h1>
        </div>
        {champion && (
          <div className="glass flex items-center gap-4 rounded-lg p-4 shadow-gold">
            <img src={trophy} alt="Trophy" className="h-16 w-12 rounded object-cover" />
            <div>
              <div className="text-xs uppercase tracking-[.2em] text-trophy">Champion</div>
              <div className="text-2xl font-black"><Flag team={champion} label imgClassName="h-6 w-9" /></div>
            </div>
          </div>
        )}
      </div>
      {!groupsComplete ? (
        <div className="glass rounded-lg p-8 text-slate-200">
          Round of 32 is locked. Complete all 72 group-stage score predictions first.
        </div>
      ) : !knockoutGenerated ? (
        <div className="glass rounded-lg p-8">
          <p className="text-slate-200">Generating the Round of 32 from your completed group prediction...</p>
        </div>
      ) : (
        <div className="grid gap-4 lg:grid-cols-5">
          {Object.entries(tree).map(([stage, matches]) => (
            <div key={stage} className="space-y-3">
              <h2 className="sticky top-20 z-10 rounded-lg bg-navy/90 py-3 text-lg font-black text-trophy">{labels[stage]}</h2>
              {matches.map((match) => {
                return (
                  <MatchScore
                    key={match.id}
                    match={match}
                    knockout
                    onChange={(home, away, penaltyWinnerId) => setKnockoutScore(match.id, home, away, penaltyWinnerId)}
                  />
                );
              })}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
