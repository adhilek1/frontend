const adminCards = [
  "Teams",
  "Groups",
  "Matches",
  "Team flags",
  "Team photos",
  "Player photos",
  "Banner images",
  "Official results",
  "Users",
  "Analytics"
];

export default function AdminDashboard() {
  return (
    <section className="section">
      <p className="mb-2 text-sm font-bold uppercase tracking-[.22em] text-trophy">Admin Dashboard</p>
      <h1 className="text-4xl font-black md:text-6xl">Operations control room.</h1>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {adminCards.map((card) => (
          <div key={card} className="glass rounded-lg p-6">
            <div className="mb-5 h-2 w-16 rounded-full bg-gradient-to-r from-trophy via-electric to-violet" />
            <h2 className="text-xl font-black">{card}</h2>
            <p className="mt-2 text-sm text-slate-300">Create, edit, upload, review, and publish changes through secured admin APIs.</p>
          </div>
        ))}
      </div>
    </section>
  );
}
