import React from 'react';
import { FiWind, FiHome, FiLayers, FiAlertTriangle, FiSun } from 'react-icons/fi';

const solutionCards = [
  {
    title: 'Air Pollution Solutions',
    description: 'AQI monitoring, pollution heatmaps, traffic control suggestions, health advisories.',
    icon: <FiWind />,
  },
  {
    title: 'Flood/Rainfall Solutions',
    description: 'Rainfall trends, river level monitoring, drainage warnings, emergency alerts.',
    icon: <FiHome />,
  },
  {
    title: 'Deforestation Solutions',
    description: 'Forest cover tracking, illegal logging detection, reforestation recommendations.',
    icon: <FiLayers />,
  },
  {
    title: 'Wildfire Risk Solutions',
    description: 'Heat anomaly maps, early warning systems, resource deployment suggestions.',
    icon: <FiAlertTriangle />,
  },
  {
    title: 'Climate Trend Solutions',
    description: 'Temperature tracking, drought risk assessment, urban heat mitigation.',
    icon: <FiSun />,
    wide: true,
  },
];

const SolutionsSection = () => (
  <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-slate-900/80 via-slate-900/60 to-slate-900/80 p-6 md:p-8 shadow-xl shadow-cyan-500/10">
    <div className="flex flex-col gap-3 md:gap-4 mb-6">
      <p className="text-xs uppercase tracking-[0.25em] text-emerald-200/90">Environmental solutions & risk scoring</p>
      <h2 className="text-2xl md:text-3xl font-semibold text-slate-50">Dashboard capabilities you can act on</h2>
      <p className="text-sm md:text-base text-slate-300 max-w-4xl">
        Each module pairs monitoring with predicted impact and recommended mitigations—so teams can respond faster with confidence.
      </p>
    </div>
    <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-4">
      {solutionCards.map((card) => (
        <div
          key={card.title}
          className={`relative overflow-hidden rounded-2xl border border-white/10 bg-white/5 p-5 flex flex-col gap-3 hover:-translate-y-1 transition transform ${
            card.wide ? 'xl:col-span-2 md:col-span-2' : ''
          }`}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-coral-300/10 via-emerald-400/10 to-cyan-500/10 opacity-0 hover:opacity-100 transition" aria-hidden />
          <div className="relative flex items-center gap-3">
            <div className="h-12 w-12 rounded-full bg-emerald-400/20 border border-emerald-300/40 text-emerald-50 flex items-center justify-center text-xl">
              {card.icon}
            </div>
            <h3 className="text-lg font-semibold text-slate-50 leading-tight">{card.title}</h3>
          </div>
          <p className="relative text-sm text-slate-200 leading-relaxed">{card.description}</p>
        </div>
      ))}
    </div>
    <div className="mt-6 rounded-2xl border border-white/10 bg-white/5 p-5">
      <h4 className="text-lg font-semibold text-slate-50">Global Environmental Risk Score</h4>
      <p className="text-sm text-slate-200 mt-2 leading-relaxed">
        The dashboard aggregates individual risk signals—Air Pollution, Flood, Deforestation, Wildfire, Climate Trends—into an overall score with confidence. Example: Air Pollution: High, Flood Risk: Medium, Wildfire Risk: Low, Climate Trend Risk: Medium → Overall: Medium.
      </p>
    </div>
  </section>
);

export default SolutionsSection;
