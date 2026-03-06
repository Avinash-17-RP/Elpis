import React from 'react';
import { FiAlertTriangle, FiChevronRight } from 'react-icons/fi';

const severityColors = {
  high: 'from-rose-500/30 to-amber-400/30 border-rose-300/40',
  medium: 'from-amber-400/30 to-emerald-300/30 border-amber-200/40',
  low: 'from-cyan-400/30 to-emerald-300/30 border-cyan-200/40',
};

const AlertCard = ({ alert }) => (
  <div className={`p-4 rounded-2xl bg-gradient-to-br ${severityColors[alert.severity]} bg-white/10 border text-slate-50`}> 
    <div className="flex items-center gap-3">
      <div className="h-10 w-10 rounded-xl bg-white/20 flex items-center justify-center text-lg"><FiAlertTriangle /></div>
      <div className="flex-1">
        <div className="text-sm font-semibold">{alert.title}</div>
        <p className="text-xs text-slate-100/80 mt-1 leading-relaxed">{alert.message}</p>
        <p className="text-xs text-cyan-50 mt-2 font-semibold">Action: {alert.action}</p>
      </div>
      <FiChevronRight className="text-slate-100/70" />
    </div>
  </div>
);

export default AlertCard;
