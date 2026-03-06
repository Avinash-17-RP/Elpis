import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import EnvironmentalDashboard from '../components/EnvironmentalDashboard';
import ElpisPredictionPanel from '../components/ElpisPredictionPanel';
import EmissionsBarChart from '../charts/EmissionsBarChart';
import { loadEmissionsData } from '../services/emissionsData';

const Dashboard = ({ theme, onToggleTheme }) => {
  const [emissions, setEmissions] = useState({ loading: true, error: null, topCountries: [], summary: null });

  useEffect(() => {
    loadEmissionsData()
      .then((data) => setEmissions({ loading: false, error: null, ...data }))
      .catch((err) => setEmissions({ loading: false, error: err.message, topCountries: [], summary: null }));
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <Navbar onToggleTheme={onToggleTheme} theme={theme} />

      <main className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-6 grid gap-6">
        {/* ── Emissions from backend ── */}
        <section className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 rounded-2xl p-5 bg-white/5 border border-white/10">
            <div className="flex items-center justify-between mb-3">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-slate-400">CH4 / N2O Emissions</p>
                <h3 className="text-lg font-semibold text-slate-50">Top emitters from uploaded dataset</h3>
              </div>
              <span className="text-xs px-3 py-1 rounded-full bg-cyan-500/20 text-cyan-50 border border-cyan-300/30">Live data</span>
            </div>
            {emissions.loading && <p className="text-sm text-slate-300">Loading emissions data...</p>}
            {emissions.error && <p className="text-sm text-rose-200">{emissions.error}</p>}
            {!emissions.loading && !emissions.error && emissions.topCountries.length > 0 && (
              <EmissionsBarChart data={emissions.topCountries} />
            )}
          </div>
          <div className="rounded-2xl p-5 bg-white/5 border border-white/10 space-y-4">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Dataset snapshot</p>
              <h3 className="text-lg font-semibold text-slate-50">Coverage & averages</h3>
            </div>
            {emissions.summary ? (
              <div className="space-y-2 text-sm text-slate-200">
                <div className="flex items-center justify-between bg-white/5 border border-white/5 rounded-xl px-3 py-2">
                  <span>Countries</span>
                  <span className="font-semibold text-cyan-200">{emissions.summary.totalCountries}</span>
                </div>
                <div className="flex items-center justify-between bg-white/5 border border-white/5 rounded-xl px-3 py-2">
                  <span>Latest year in dataset</span>
                  <span className="font-semibold text-emerald-200">{emissions.summary.coverageYear}</span>
                </div>
                <div className="flex items-center justify-between bg-white/5 border border-white/5 rounded-xl px-3 py-2">
                  <span>Avg CH4 emissions</span>
                  <span className="font-semibold text-emerald-200">{emissions.summary.avgCh4 ?? '—'}</span>
                </div>
                <div className="flex items-center justify-between bg-white/5 border border-white/5 rounded-xl px-3 py-2">
                  <span>Avg N2O emissions</span>
                  <span className="font-semibold text-cyan-200">{emissions.summary.avgN2o ?? '—'}</span>
                </div>
              </div>
            ) : (
              <p className="text-sm text-slate-300">Loading coverage...</p>
            )}
          </div>
        </section>

        {/* ── Environmental Dashboard (forest + air) ── */}
        <EnvironmentalDashboard />

        {/* ── Elpis ML Predictions ── */}
        <ElpisPredictionPanel />
      </main>
    </div>
  );
};

export default Dashboard;
