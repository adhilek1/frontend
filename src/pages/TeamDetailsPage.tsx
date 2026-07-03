import { Link, useParams } from "react-router-dom";
import trophy from "../assets/trophy-flags.jpg";
import Flag from "../components/Flag";
import { teams } from "../data/teams";

export default function TeamDetailsPage() {
  const { teamId } = useParams();
  const team = teams.find((item) => item.id === teamId) ?? teams[0];

  return (
    <section className="section grid items-start gap-8 md:grid-cols-[.8fr_1.2fr]">
      <div className="glass rounded-lg p-6 text-center">
        <div className="flex justify-center">
          <Flag team={team} imgClassName="h-20 w-32" />
        </div>
        <h1 className="mt-4 text-4xl font-black">{team.name}</h1>
        <p className="mt-2 text-trophy">Group {team.group}</p>
        <img src={trophy} alt="Team tournament visual" className="mt-6 aspect-[4/5] rounded-lg object-cover" loading="lazy" />
      </div>
      <div>
        <p className="mb-2 text-sm font-bold uppercase tracking-[.22em] text-trophy">Team Details</p>
        <h2 className="text-4xl font-black md:text-6xl">Tournament profile</h2>
        <p className="mt-5 text-lg text-slate-300">{team.description}</p>
        <div className="mt-8 glass rounded-lg p-6">
          <h3 className="text-2xl font-black">Key players</h3>
          <div className="mt-4 grid gap-3 sm:grid-cols-3">
            {team.keyPlayers.map((player) => (
              <div key={player} className="rounded-lg border border-white/10 bg-white/[.05] p-4 font-semibold">
                {player}
              </div>
            ))}
          </div>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {teams.slice(0, 12).map((item) => (
            <Link key={item.id} to={`/teams/${item.id}`} className="rounded-lg border border-white/10 p-3 text-center hover:border-trophy">
              <div className="flex justify-center"><Flag team={item} imgClassName="h-5 w-8" /></div>
              <div className="mt-1 truncate text-sm font-bold">{item.name}</div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
