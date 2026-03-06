import React from 'react';

const StatCard = ({ label, value, delta, icon, accent }) => (
  <div className="relative overflow-hidden rounded-2xl p-4 bg-white/5 border border-white/10 hover:-translate-y-0.5 transition transform">
    <div className={`absolute inset-0 bg-gradient-to-br ${accent} opacity-30 blur-3xl`} aria-hidden />
    <div className="relative flex items-center justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">{label}</p>
        <div className="mt-2 text-2xl font-semibold text-slate-50">{value}</div>
        <div className={`mt-1 text-xs font-semibold ${delta >= 0 ? 'text-emerald-300' : 'text-rose-300'}`}>
          {delta >= 0 ? '+' : ''}
          {delta}
          {typeof value === 'number' ? '%' : ''} vs prev
        </div>
      </div>
      <div className="h-12 w-12 rounded-xl bg-white/15 border border-white/10 flex items-center justify-center text-xl shadow-inner">
        <span aria-hidden>{icon}</span>
      </div>
    </div>
  </div>
);

export default StatCard;
