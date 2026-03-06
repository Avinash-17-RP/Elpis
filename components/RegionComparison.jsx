import React from 'react';
import { FiArrowRight } from 'react-icons/fi';

const Meter = ({ label, left, right, unit }) => {
  const total = Math.max(left, right, 1);
  const leftPct = Math.round((left / total) * 100);
  const rightPct = Math.round((right / total) * 100);
  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs text-slate-300">
        <span>{label}</span>
        <span className="text-slate-100 font-semibold">
          {left}{unit} vs {right}{unit}
        </span>
      </div>
      <div className="flex h-2 rounded-full overflow-hidden bg-white/10">
        <div className="bg-gradient-to-r from-emerald-400 to-cyan-400" style={{ width: `${leftPct}%` }} />
        <div className="bg-gradient-to-r from-sky-400 to-blue-500" style={{ width: `${rightPct}%` }} />
      </div>
      <div className="flex justify-between text-[11px] text-slate-400">
        <span>{leftPct}%</span>
        <span>{rightPct}%</span>
      </div>
    </div>
  );
};

const RegionComparison = ({ comparison }) => (
  <div className="rounded-2xl p-5 bg-white/5 border border-white/10">
    <div className="flex items-center justify-between">
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Region Comparison</p>
        <h3 className="text-lg font-semibold text-slate-50 mt-1">{comparison.left.city} vs {comparison.right.city}</h3>
      </div>
      <button className="text-xs font-semibold text-cyan-200 bg-white/10 border border-white/10 px-3 py-1.5 rounded-lg hover:bg-white/20 transition flex items-center gap-2">
        View full report <FiArrowRight />
      </button>
    </div>
    <div className="grid md:grid-cols-2 gap-4 mt-4">
      <div className="p-3 rounded-xl bg-white/5 border border-white/5">
        <p className="text-xs text-slate-400">AQI</p>
        <p className="text-2xl font-semibold text-emerald-200">{comparison.left.aqi}</p>
        <p className="text-sm text-slate-300">{comparison.left.city}</p>
      </div>
      <div className="p-3 rounded-xl bg-white/5 border border-white/5">
        <p className="text-xs text-slate-400">AQI</p>
        <p className="text-2xl font-semibold text-cyan-200">{comparison.right.aqi}</p>
        <p className="text-sm text-slate-300">{comparison.right.city}</p>
      </div>
    </div>
    <div className="mt-5 space-y-4">
      <Meter label="Temperature" left={comparison.left.temp} right={comparison.right.temp} unit="°C" />
      <Meter label="Rainfall" left={comparison.left.rainfall} right={comparison.right.rainfall} unit=" mm" />
    </div>
  </div>
);

export default RegionComparison;
