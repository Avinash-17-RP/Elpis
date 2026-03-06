import React from 'react';
import {
  FiHome,
  FiWind,
  FiTrendingUp,
  FiActivity,
  FiMap,
  FiLayers,
  FiAlertTriangle,
  FiSettings,
} from 'react-icons/fi';

const navItems = [
  { label: 'Dashboard Overview', icon: <FiHome /> },
  { label: 'Air Quality Monitor', icon: <FiWind /> },
  { label: 'Climate Trends', icon: <FiTrendingUp /> },
  { label: 'Pollution Analytics', icon: <FiActivity /> },
  { label: 'Environmental Map', icon: <FiMap /> },
  { label: 'Region Comparison', icon: <FiLayers /> },
  { label: 'Alerts & Insights', icon: <FiAlertTriangle /> },
  { label: 'Settings', icon: <FiSettings /> },
];

const Sidebar = () => (
  <aside className="hidden lg:flex w-72 flex-col gap-4 px-4 py-6 bg-white/5 dark:bg-slate-900/40 backdrop-blur-xl border-r border-white/10 sticky top-0 h-screen">
    <div className="text-xs uppercase tracking-[0.2em] text-slate-400 px-2">Navigation</div>
    <nav className="flex flex-col gap-1">
      {navItems.map((item) => (
        <button
          key={item.label}
          className="flex items-center gap-3 px-3 py-3 rounded-xl text-sm font-medium text-slate-100 bg-white/5 border border-white/5 hover:border-cyan-300/50 hover:bg-white/10 transition group"
        >
          <span className="text-lg text-cyan-300 group-hover:scale-110 transition-transform">{item.icon}</span>
          <span>{item.label}</span>
        </button>
      ))}
    </nav>
    <div className="mt-auto p-4 rounded-2xl bg-gradient-to-br from-emerald-500/20 to-cyan-500/20 border border-white/10">
      <p className="text-sm text-slate-100 font-semibold">Stay ahead of risks</p>
      <p className="text-xs text-slate-300 mt-1">Enable alerts to receive proactive environmental warnings.</p>
      <button className="mt-3 w-full py-2 rounded-lg bg-white/15 border border-white/10 text-sm font-semibold text-slate-50 hover:bg-white/25 transition">
        Enable Alerts
      </button>
    </div>
  </aside>
);

export default Sidebar;
