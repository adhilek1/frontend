import trophy from "../assets/trophy-flags.jpg";
import { useEffect, useState } from "react";

const kickoff = new Date("2026-06-11T00:00:00-07:00").getTime();

function getRemaining() {
  const diff = Math.max(0, kickoff - Date.now());
  const day = 1000 * 60 * 60 * 24;
  const hour = 1000 * 60 * 60;
  const minute = 1000 * 60;
  return {
    days: Math.floor(diff / day),
    hours: Math.floor((diff % day) / hour),
    minutes: Math.floor((diff % hour) / minute),
    seconds: Math.floor((diff % minute) / 1000)
  };
}

export default function Countdown() {
  const [remaining, setRemaining] = useState(getRemaining);

  useEffect(() => {
    const timer = window.setInterval(() => setRemaining(getRemaining()), 1000);
    return () => window.clearInterval(timer);
  }, []);
  return (
    <section className="section grid items-center gap-8 md:grid-cols-[1fr_.85fr]">
      <div>
        <p className="mb-3 text-sm font-bold uppercase tracking-[.22em] text-trophy">Countdown</p>
        <h2 className="text-3xl font-black md:text-5xl">The road to 2026 is already moving.</h2>
        <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {Object.entries(remaining).map(([label, value]) => (
            <div key={label} className="glass rounded-lg p-4 text-center">
              <div className="text-3xl font-black text-white">{String(value).padStart(2, "0")}</div>
              <div className="mt-1 text-xs uppercase tracking-[.2em] text-slate-300">{label}</div>
            </div>
          ))}
        </div>
      </div>
      <img
        src={trophy}
        alt="World Cup trophy surrounded by country flags"
        className="aspect-[4/5] w-full rounded-lg object-cover shadow-gold"
        loading="lazy"
      />
    </section>
  );
}
