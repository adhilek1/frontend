import type { Standing } from "../types";
import Flag from "./Flag";

type Props = {
  standings: Standing[];
  bestThirdIds?: Set<string>;
};

export default function StandingTable({ standings, bestThirdIds }: Props) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[620px] text-sm">
        <thead className="text-left text-xs uppercase tracking-[.16em] text-slate-400">
          <tr>
            <th className="py-2">Team</th>
            <th>P</th>
            <th>W</th>
            <th>D</th>
            <th>L</th>
            <th>GF</th>
            <th>GA</th>
            <th>GD</th>
            <th>Pts</th>
          </tr>
        </thead>
        <tbody>
          {standings.map((row, index) => {
            const qualified = index < 2 || bestThirdIds?.has(row.team.id);
            return (
              <tr key={row.team.id} className={qualified ? "border-l-4 border-trophy bg-trophy/10" : "border-l-4 border-transparent"}>
                <td className="py-2 pr-3 font-semibold">
                  <Flag team={row.team} label />
                </td>
                <td>{row.played}</td>
                <td>{row.wins}</td>
                <td>{row.draws}</td>
                <td>{row.losses}</td>
                <td>{row.goalsFor}</td>
                <td>{row.goalsAgainst}</td>
                <td>{row.goalDifference}</td>
                <td className="font-black text-trophy">{row.points}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
