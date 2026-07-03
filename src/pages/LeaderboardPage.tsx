import Flag from "../components/Flag";
import { teams } from "../data/teams";

const leaders = [
  { name: "Ava Silva", points: 184, accuracy: "92%", championId: "c-brazil" },
  { name: "Noah Carter", points: 177, accuracy: "89%", championId: "j-argentina" },
  { name: "Mia Santos", points: 169, accuracy: "86%", championId: "k-portugal" },
  { name: "Liam Brooks", points: 162, accuracy: "83%", championId: "i-france" },
  { name: "Sofia Martins", points: 155, accuracy: "81%", championId: "l-england" }
];

export default function LeaderboardPage() {
  return (
    <section className="section">
      <p className="mb-2 text-sm font-bold uppercase tracking-[.22em] text-trophy">Leaderboard</p>
      <h1 className="text-4xl font-black md:text-6xl">Global prediction ranking.</h1>
      <div className="mt-8 grid gap-6 md:grid-cols-[1fr_.7fr]">
        <div className="glass rounded-lg p-6">
          <div className="space-y-3">
            {leaders.map((leader, index) => {
              const champion = teams.find((team) => team.id === leader.championId);
              return (
                <div key={leader.name} className="grid grid-cols-[auto_1fr_auto] items-center gap-4 rounded-lg border border-white/10 bg-white/[.05] p-4">
                  <div className="grid h-11 w-11 place-items-center rounded-full bg-trophy font-black text-navy">{index + 1}</div>
                  <div>
                    <div className="font-black">{leader.name}</div>
                    <div className="mt-1 flex flex-wrap items-center gap-2 text-sm text-slate-400">
                      <span>{leader.accuracy} prediction accuracy</span>
                      {champion && <span className="inline-flex items-center gap-1">Champion pick: <Flag team={champion} label /></span>}
                    </div>
                  </div>
                  <div className="text-xl font-black text-trophy">{leader.points}</div>
                </div>
              );
            })}
          </div>
        </div>
        <div className="glass rounded-lg p-6">
          <h2 className="text-2xl font-black">Points model</h2>
          <div className="mt-5 space-y-3 text-slate-300">
            <p><strong className="text-white">3 pts</strong> correct winner</p>
            <p><strong className="text-white">5 pts</strong> exact score</p>
            <p><strong className="text-white">2 pts</strong> correct qualified team</p>
          </div>
        </div>
      </div>
    </section>
  );
}
