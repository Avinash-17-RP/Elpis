import React from 'react';
import { FiActivity, FiAlertTriangle, FiTarget } from 'react-icons/fi';

const approachLevels = [
  {
    id: '01',
    title: 'Level 1: Monitoring (what is happening)',
    description:
      'Continuous data collection from sensors and public datasets; interactive maps showing current conditions; visualization of pollution trends, real-time air quality, rainfall tracking, and watershed status to reveal immediate risks.',
    icon: <FiActivity />,
  },
  {
    id: '02',
    title: 'Level 2: Prediction (what will happen)',
    description:
      'AI-driven forecasts that predict pollution spikes, flood risk, wildfire likelihood; short- and medium-term scenarios with early-warning indicators to anticipate emerging environmental threats.',
    icon: <FiAlertTriangle />,
  },
  {
    id: '03',
    title: 'Level 3: Solutions (what should be done)',
    description:
      'Actionable, prioritized recommendations: traffic control to cut emissions, community flood prep, wildfire mitigation, conservation steps—each tied to predicted impacts and confidence levels.',
    icon: <FiTarget />,
  },
];

const ApproachSection = () => (
  <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-900/80 p-6 md:p-8 shadow-xl shadow-emerald-500/10">
    <div className="flex flex-col gap-3 md:gap-4 mb-6">
      <p className="text-xs uppercase tracking-[0.25em] text-emerald-200/90">Our solution approach</p>
      <h2 className="text-2xl md:text-3xl font-semibold text-slate-50">Monitor → Predict → Act</h2>
      <p className="text-sm md:text-base text-slate-300 max-w-4xl">
        A three-level flow that keeps stakeholders situationally aware, anticipates risks, and recommends targeted actions.
      </p>
    </div>
    <div className="grid md:grid-cols-3 gap-4">
      {approachLevels.map((item) => (
        <div
          key={item.id}
          className="group relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 flex flex-col gap-3 hover:-translate-y-1 transition transform"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-emerald-400/10 via-cyan-400/10 to-blue-500/10 opacity-0 group-hover:opacity-100 transition" aria-hidden />
          <div className="relative flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-sm font-semibold text-emerald-200">{item.id}</span>
              <div className="h-10 w-10 rounded-xl bg-emerald-500/20 border border-emerald-400/30 text-emerald-100 flex items-center justify-center text-lg">
                {item.icon}
              </div>
            </div>
            <div className="h-px flex-1 ml-3 bg-gradient-to-r from-emerald-300/50 to-transparent" />
          </div>
          <div className="relative space-y-2">
            <h3 className="text-lg font-semibold text-slate-50 leading-tight">{item.title}</h3>
            <p className="text-sm text-slate-200 leading-relaxed">{item.description}</p>
          </div>
        </div>
      ))}
    </div>
  </section>
);

export default ApproachSection;
