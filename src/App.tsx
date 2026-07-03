import { lazy, Suspense } from "react";
import { Link, NavLink, Route, Routes } from "react-router-dom";
import logo from "./assets/fifa-26-logo.jpg";

const AdminDashboard = lazy(() => import("./pages/AdminDashboard"));
const GroupsPage = lazy(() => import("./pages/GroupsPage"));
const HomePage = lazy(() => import("./pages/HomePage"));
const KnockoutPage = lazy(() => import("./pages/KnockoutPage"));
const LeaderboardPage = lazy(() => import("./pages/LeaderboardPage"));
const TeamDetailsPage = lazy(() => import("./pages/TeamDetailsPage"));

const navItems = [
  ["Groups", "/groups"],
  ["Knockout", "/knockout"],
  ["Teams", "/teams/c-brazil"],
  ["Leaderboard", "/leaderboard"],
  ["Admin", "/admin"]
];

export default function App() {
  return (
    <div className="min-h-screen bg-navy text-white">
      <header className="fixed inset-x-0 top-0 z-50 border-b border-white/10 bg-navy/80 backdrop-blur-xl">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3">
          <Link to="/" className="flex items-center gap-3">
            <img src={logo} alt="FIFA 26" className="h-10 w-8 rounded object-cover" loading="eager" />
            <span className="hidden text-sm font-bold uppercase tracking-[.2em] text-trophy sm:inline">
              WC26 Predictor
            </span>
          </Link>
          <div className="hidden items-center gap-1 overflow-x-auto text-sm md:flex">
            {navItems.map(([label, href]) => (
              <NavLink key={href} to={href} className={({ isActive }) => `nav-link ${isActive ? "active" : ""}`}>
                {label}
              </NavLink>
            ))}
          </div>
        </nav>
      </header>
      <main className="pb-24 pt-16 md:pb-0">
        <Suspense fallback={<div className="section text-slate-300">Loading tournament experience...</div>}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/groups" element={<GroupsPage />} />
            <Route path="/knockout" element={<KnockoutPage />} />
            <Route path="/teams/:teamId" element={<TeamDetailsPage />} />
            <Route path="/leaderboard" element={<LeaderboardPage />} />
            <Route path="/admin" element={<AdminDashboard />} />
          </Routes>
        </Suspense>
      </main>
      <nav className="mobile-tabbar md:hidden" aria-label="Primary mobile navigation">
        {navItems.map(([label, href]) => (
          <NavLink key={href} to={href} className={({ isActive }) => `mobile-tab ${isActive ? "active" : ""}`}>
            <span className="mobile-tab-dot" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>
    </div>
  );
}
