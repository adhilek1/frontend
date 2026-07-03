import { Link } from "react-router-dom";
import stadium from "../assets/stadium-players.jpg";
import trophy from "../assets/trophy-flags.jpg";
import logo from "../assets/fifa-26-logo.jpg";
import Countdown from "../components/Countdown";
import Flag from "../components/Flag";
import { teams } from "../data/teams";

export default function HomePage() {
  return (
    <>
      <section className="relative min-h-[calc(100vh-4rem)] overflow-hidden">
        <img src={stadium} alt="Players walking toward the World Cup trophy" className="absolute inset-0 h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-navy/70 via-navy/72 to-navy" />
        <div className="absolute left-1/2 top-[46%] h-44 w-44 -translate-x-1/2 -translate-y-1/2 rounded-full bg-trophy/30 blur-3xl" />
        <div className="relative z-10 mx-auto flex min-h-[calc(100vh-4rem)] max-w-7xl flex-col justify-center px-4 pb-14 pt-20">
          <div className="max-w-3xl">
            <img src={logo} alt="FIFA 26 logo" className="mb-6 h-20 w-16 rounded object-cover shadow-gold" />
            <h1 className="text-5xl font-black leading-tight md:text-7xl">Predict The FIFA World Cup 2026</h1>
            <p className="mt-5 max-w-2xl text-lg text-slate-200 md:text-2xl">
              Create your tournament journey and crown your champion.
            </p>
            <Link
              to="/groups"
              className="mt-8 inline-flex rounded-full bg-trophy px-7 py-4 text-sm font-black uppercase tracking-[.18em] text-navy shadow-gold transition hover:scale-[1.02]"
            >
              Start Prediction
            </Link>
          </div>
        </div>
      </section>
      <Countdown />
      <section className="floodlights">
        <div className="section grid gap-6 md:grid-cols-3">
          {["Group stage", "Knockout bracket", "Champion reveal"].map((title, index) => (
            <div key={title} className="glass rounded-lg p-6">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-trophy text-xl font-black text-navy">
                {index + 1}
              </div>
              <h3 className="text-2xl font-black">{title}</h3>
              <p className="mt-3 text-slate-300">
                {index === 0
                  ? "Enter all 72 scores and watch tables update instantly."
                  : index === 1
                    ? "Qualifiers seed into a full FIFA-style 32-team bracket."
                    : "Reveal your final winner with trophy visuals and golden effects."}
              </p>
            </div>
          ))}
        </div>
      </section>
      <section className="section grid items-center gap-8 md:grid-cols-[.85fr_1fr]">
        <img src={trophy} alt="World Cup trophy flags" className="rounded-lg object-cover shadow-blue" loading="lazy" />
        <div>
          <p className="mb-3 text-sm font-bold uppercase tracking-[.22em] text-trophy">Featured Teams</p>
          <h2 className="text-3xl font-black md:text-5xl">Forty-eight routes. One trophy.</h2>
          <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {teams.slice(4, 16).map((team) => (
              <Link to={`/teams/${team.id}`} key={team.id} className="glass rounded-lg p-4 transition hover:border-trophy/70">
                <Flag team={team} imgClassName="h-6 w-9" />
                <div className="mt-2 font-bold">{team.name}</div>
                <div className="text-sm text-slate-400">Group {team.group}</div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
