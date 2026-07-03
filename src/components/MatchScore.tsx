import type { Match } from "../types";
import { getTeam } from "../logic/tournament";
import Flag from "./Flag";

type Props = {
  match: Match;
  onChange: (home?: number, away?: number, penaltyWinnerId?: string) => void;
  knockout?: boolean;
};

function parseScore(value: string) {
  if (value === "") return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) && parsed >= 0 ? parsed : undefined;
}

export default function MatchScore({ match, onChange, knockout }: Props) {
  const home = getTeam(match.homeId);
  const away = getTeam(match.awayId);
  const isDraw = knockout && match.homeScore !== undefined && match.homeScore === match.awayScore;

  return (
    <div className="rounded-lg border border-white/10 bg-white/[.06] p-3 transition hover:border-trophy/60">
      {match.label && <div className="mb-2 text-xs font-bold uppercase tracking-[.14em] text-trophy">{match.label}</div>}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3">
        <span className="truncate font-semibold">{home ? <Flag team={home} label /> : "TBD"}</span>
        <div className="flex items-center gap-2">
          <input
            className="field-input"
            type="number"
            min={0}
            value={match.homeScore ?? ""}
            onChange={(event) => onChange(parseScore(event.target.value), match.awayScore, match.penaltyWinnerId)}
            aria-label={`${home?.name ?? "Home"} score`}
          />
          <span className="text-slate-400">:</span>
          <input
            className="field-input"
            type="number"
            min={0}
            value={match.awayScore ?? ""}
            onChange={(event) => onChange(match.homeScore, parseScore(event.target.value), match.penaltyWinnerId)}
            aria-label={`${away?.name ?? "Away"} score`}
          />
        </div>
        <span className="truncate text-right font-semibold">{away ? <Flag team={away} label className="justify-end" /> : "TBD"}</span>
      </div>
      {isDraw && (
        <div className="mt-3 flex flex-wrap items-center gap-2 text-sm text-slate-300">
          <span>Penalty winner</span>
          {[home, away].filter(Boolean).map((team) => (
            <button
              key={team!.id}
              className={`rounded-full border px-3 py-1 ${
                match.penaltyWinnerId === team!.id ? "border-trophy bg-trophy text-navy" : "border-white/15"
              }`}
              onClick={() => onChange(match.homeScore, match.awayScore, team!.id)}
              type="button"
            >
              {team!.name}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
