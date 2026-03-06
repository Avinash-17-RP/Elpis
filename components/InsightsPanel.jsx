import React from 'react';
import { FiZap } from 'react-icons/fi';

const InsightsPanel = ({ insights }) => (
  <div className="rounded-2xl p-5 bg-white/5 border border-white/10">
    <div className="flex items-center gap-2 mb-3">
      <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-cyan-400 to-emerald-400 flex items-center justify-center text-slate-900 text-lg font-bold shadow-lg">
        <FiZap />
      </div>
      <div>
        <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Environmental Insights</p>
        <p className="text-lg font-semibold text-slate-50">Auto-generated takeaways</p>
      </div>
    </div>
    <div className="space-y-3">
      {insights.map((item, idx) => (
        <div key={idx} className="flex gap-3 items-start">
          <div className="h-6 w-6 rounded-full bg-white/10 border border-white/10 flex items-center justify-center text-[11px] text-cyan-200">
            {idx + 1}
          </div>
          <p className="text-sm text-slate-100 leading-relaxed">{item}</p>
        </div>
      ))}
    </div>
  </div>
);

export default InsightsPanel;
