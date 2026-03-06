import React, { useEffect, useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';
import StatCard from '../components/StatCard';
import AlertCard from '../components/AlertCard';
import RegionComparison from '../components/RegionComparison';
import InsightsPanel from '../components/InsightsPanel';
import EnvironmentalDashboard from '../components/EnvironmentalDashboard';
import ElpisControlCenter from '../components/ElpisControlCenter';
import AqiTrendChart from '../charts/AqiTrendChart';
import TemperatureTrendChart from '../charts/TemperatureTrendChart';
import RainfallBarChart from '../charts/RainfallBarChart';
import PollutionPieChart from '../charts/PollutionPieChart';
import EmissionsBarChart from '../charts/EmissionsBarChart';
import EnvironmentalMap from '../maps/EnvironmentalMap';
import { stats, trendSeries, mapPoints, alerts, comparison, insights } from '../services/mockData';
import { loadEmissionsData } from '../services/emissionsData';
import { loadAlerts, loadComparison, loadInsights } from '../services/dashboardApi';

const Dashboard = ({ theme, onToggleTheme }) => {
  const [emissions, setEmissions] = useState({ loading: true, error: null, topCountries: [], summary: null });
  const [alertData, setAlertData] = useState(alerts);
  const [insightData, setInsightData] = useState(insights);
  const [comparisonData, setComparisonData] = useState(comparison);

  useEffect(() => {
    loadEmissionsData()
      .then((data) => setEmissions({ loading: false, error: null, ...data }))
      .catch((err) => setEmissions({ loading: false, error: err.message, topCountries: [], summary: null }));

    Promise.all([
      loadAlerts(alerts),
      loadInsights(insights),
      loadComparison(comparison, comparison.left.city, comparison.right.city),
    ])
      .then(([apiAlerts, apiInsights, apiComparison]) => {
        setAlertData(apiAlerts);
        setInsightData(apiInsights);
        setComparisonData(apiComparison);
      })
      .catch(() => {
        setAlertData(alerts);
        setInsightData(insights);
        setComparisonData(comparison);
      });
  }, []);

  return (
    <div className="flex min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-slate-100">
      <Sidebar />
      <div className="flex-1 flex flex-col">
        <Navbar onToggleTheme={onToggleTheme} theme={theme} />
        <main className="p-6 md:p-8 grid gap-6">
          <section className="card-grid">
            {stats.map((item) => (
              <StatCard key={item.label} {...item} />
            ))}
          </section>

          <section className="grid xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 grid md:grid-cols-2 gap-6">
              <div className="rounded-2xl p-5 bg-white/5 border border-white/10 chart-card">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Air Quality Trend</p>
                    <h3 className="text-lg font-semibold text-slate-50">7-day AQI movement</h3>
                  </div>
                  <span className="text-xs px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-100 border border-emerald-300/30">Stable</span>
                </div>
                <AqiTrendChart series={trendSeries.aqi} />
              </div>
              <div className="rounded-2xl p-5 bg-white/5 border border-white/10 chart-card">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Temperature Trend</p>
                    <h3 className="text-lg font-semibold text-slate-50">Weekly °C profile</h3>
                  </div>
                  <span className="text-xs px-3 py-1 rounded-full bg-amber-500/20 text-amber-50 border border-amber-300/30">+1.2°C</span>
                </div>
                <TemperatureTrendChart series={trendSeries.temperature} />
              </div>
            </div>
            <div className="grid gap-6">
              <div className="rounded-2xl p-5 bg-white/5 border border-white/10 chart-card">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Rainfall</p>
                    <h3 className="text-lg font-semibold text-slate-50">Weekly rainfall (mm)</h3>
                  </div>
                </div>
                <RainfallBarChart series={trendSeries.rainfall} />
              </div>
              <div className="rounded-2xl p-5 bg-white/5 border border-white/10 chart-card">
                <div className="flex items-center justify-between mb-3">
                  <div>
                    <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Pollution Mix</p>
                    <h3 className="text-lg font-semibold text-slate-50">Composition snapshot</h3>
                  </div>
                </div>
                <PollutionPieChart series={trendSeries.pollutionComposition} />
              </div>
            </div>
          </section>

          <section className="grid xl:grid-cols-3 gap-6">
            <div className="xl:col-span-2 rounded-2xl p-5 bg-white/5 border border-white/10 chart-card">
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

          <EnvironmentalDashboard />

          <ElpisControlCenter />

          <section className="grid lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <EnvironmentalMap mapPoints={mapPoints} />
            </div>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Environmental Risk Alerts</p>
                  <h3 className="text-lg font-semibold text-slate-50">Stay ahead of spikes</h3>
                </div>
                <span className="text-xs bg-rose-500/20 text-rose-100 border border-rose-300/30 px-3 py-1 rounded-full">Live</span>
              </div>
              <div className="space-y-3">
                {alertData.map((alert) => (
                  <AlertCard key={alert.title} alert={alert} />
                ))}
              </div>
            </div>
          </section>

          <section className="grid xl:grid-cols-2 gap-6">
            <RegionComparison comparison={comparisonData} />
            <InsightsPanel insights={insightData} />
          </section>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;
