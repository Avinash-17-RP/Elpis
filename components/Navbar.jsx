import React from 'react';
import { FiBell, FiSearch, FiUser, FiSun, FiMoon } from 'react-icons/fi';

const Navbar = ({ onToggleTheme, theme }) => (
  <header className="flex items-center justify-between px-6 py-4 bg-white/5 dark:bg-slate-900/40 backdrop-blur-xl border-b border-white/10 sticky top-0 z-30">
    <div className="flex items-center gap-3 text-lg font-semibold tracking-tight">
      <div className="h-10 w-10 rounded-2xl bg-gradient-to-br from-emerald-400/80 to-cyan-500/80 flex items-center justify-center text-slate-900 shadow-lg shadow-emerald-500/30">
        EI
      </div>
      <div>
        <div className="text-slate-50">Environmental Intelligence Dashboard</div>
        <p className="text-xs text-slate-400">Planetary insights at a glance</p>
      </div>
    </div>

    <div className="flex items-center gap-3 w-full max-w-xl mx-6">
      <div className="flex items-center gap-2 flex-1 bg-white/10 border border-white/10 rounded-full px-4 py-2 focus-within:border-cyan-300/60 transition">
        <FiSearch className="text-slate-300" />
        <input
          type="text"
          placeholder="Search locations, regions, or stations"
          className="bg-transparent w-full text-sm text-slate-100 placeholder:text-slate-500 outline-none"
        />
      </div>
      <button
        onClick={onToggleTheme}
        className="h-10 w-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-slate-100 hover:bg-white/15 transition"
        aria-label="Toggle theme"
      >
        {theme === 'dark' ? <FiSun /> : <FiMoon />}
      </button>
      <button className="h-10 w-10 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-slate-100 hover:bg-white/15 transition" aria-label="Notifications">
        <FiBell />
      </button>
      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-cyan-400 to-emerald-400 text-slate-900 font-semibold flex items-center justify-center border border-white/20 shadow-lg">
        AV
      </div>
    </div>
  </header>
);

export default Navbar;
