import React, { useEffect, useMemo, useState } from 'react';
import { Line, LineChart, CartesianGrid, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import {
  getElpisDatasets,
  getElpisDatasetPreview,
  getElpisClimate,
  getElpisForest,
  getElpisForestCountries,
  getElpisCombined,
  getElpisSimulation,
  getElpisSolutions,
} from '../services/elpisApi';

const SCENARIOS = [
  { value: 'current', label: 'Current Trend' },
  { value: 'industrial_growth', label: 'Industrial Growth' },
  { value: 'green_transition', label: 'Green Transition' },
];

const badge = (risk) => {
  const map = {
    HIGH: 'bg-rose-500/20 text-rose-200 border-rose-400/40',
    MEDIUM: 'bg-amber-500/20 text-amber-200 border-amber-400/40',
    LOW: 'bg-emerald-500/20 text-emerald-200 border-emerald-400/40',
  };
  return map[risk] || 'bg-slate-500/15 text-slate-300 border-slate-400/30';
};

/* ───── tiny reusable pieces ───── */
const Card = ({ children, className = '' }) => (
  <div className={`rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm ${className}`}>
    {children}
  </div>
);
const Label = ({ children }) => (
  <p className="text-[10px] uppercase tracking-[0.18em] text-slate-400 mb-1">{children}</p>
);

/* icon lookup for solution cards */
const SolIcon = ({ name }) => {
  const icons = {
    flame: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M15.362 5.214A8.252 8.252 0 0112 21 8.25 8.25 0 016.038 7.048 8.287 8.287 0 009 9.6a8.983 8.983 0 013.361-6.867 8.21 8.21 0 003 2.48z" />
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 18a3.75 3.75 0 00.495-7.467 5.99 5.99 0 00-1.925 3.546 5.974 5.974 0 01-2.133-1A3.75 3.75 0 0012 18z" />
      </svg>
    ),
    globe: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M12 21a9.004 9.004 0 008.716-6.747M12 21a9.004 9.004 0 01-8.716-6.747M12 21c2.485 0 4.5-4.03 4.5-9S14.485 3 12 3m0 18c-2.485 0-4.5-4.03-4.5-9S9.515 3 12 3m0 0a8.997 8.997 0 017.843 4.582M12 3a8.997 8.997 0 00-7.843 4.582m15.686 0A11.953 11.953 0 0112 10.5c-2.998 0-5.74-1.1-7.843-2.918m15.686 0A8.959 8.959 0 0121 12c0 .778-.099 1.533-.284 2.253m0 0A17.919 17.919 0 0112 16.5a17.92 17.92 0 01-8.716-2.247m0 0A9.015 9.015 0 003 12c0-1.605.42-3.113 1.157-4.418" />
      </svg>
    ),
    'check-circle': (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
      </svg>
    ),
    shield: (
      <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
        <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z" />
      </svg>
    ),
  };
  // Default lightbulb for everything not listed
  return icons[name] || (
    <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
      <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
    </svg>
  );
};

const urgencyColor = (u) => {
  if (u >= 80) return { bar: 'bg-rose-500', text: 'text-rose-300', bg: 'bg-rose-500/10 border-rose-400/30' };
  if (u >= 50) return { bar: 'bg-amber-500', text: 'text-amber-300', bg: 'bg-amber-500/10 border-amber-400/30' };
  return { bar: 'bg-emerald-500', text: 'text-emerald-300', bg: 'bg-emerald-500/10 border-emerald-400/30' };
};

/* ════════════════════════════════════════════════════════ */
const ElpisPredictionPanel = () => {
  /* ── controls ── */
  const [scenario, setScenario] = useState('current');
  const [country, setCountry] = useState('');
  const [countries, setCountries] = useState([]);

  /* ── results (null = not yet loaded) ── */
  const [climate, setClimate] = useState(null);
  const [forest, setForest] = useState(null);
  const [combined, setCombined] = useState(null);
  const [simulation, setSimulation] = useState([]);

  /* ── dataset explorer ── */
  const [datasets, setDatasets] = useState([]);
  const [selectedDataset, setSelectedDataset] = useState('');
  const [preview, setPreview] = useState(null);

  /* ── ui ── */
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [hasRun, setHasRun] = useState(false);
  const [tab, setTab] = useState('predictions'); // predictions | solutions | explorer

  /* ── AI solutions ── */
  const [solutions, setSolutions] = useState(null);
  const [solLoading, setSolLoading] = useState(false);
  const [solScenario, setSolScenario] = useState('current');

  /* Load countries + datasets once on mount */
  useEffect(() => {
    getElpisForestCountries()
      .then((res) => setCountries(res?.countries || []))
      .catch(() => {});
    getElpisDatasets()
      .then((res) => {
        const list = Array.isArray(res?.datasets) ? res.datasets : [];
        setDatasets(list);
        if (list.length) setSelectedDataset(list[0]);
      })
      .catch(() => {});
  }, []);

  /* preview when dataset changes */
  useEffect(() => {
    if (!selectedDataset) return;
    getElpisDatasetPreview(selectedDataset, 8)
      .then(setPreview)
      .catch(() => {});
  }, [selectedDataset]);

  /* ── Run predictions on button click ── */
  const runPredictions = async () => {
    setLoading(true);
    setError('');
    try {
      const [climateRes, forestRes, combinedRes, simRes] = await Promise.all([
        getElpisClimate(scenario, true),
        getElpisForest(country, true),
        getElpisCombined(scenario, true),
        getElpisSimulation(scenario, 20, true),
      ]);
      setClimate(climateRes);
      setForest(forestRes);
      setCombined(combinedRes);
      setSimulation(Array.isArray(simRes?.series) ? simRes.series : []);
      setHasRun(true);
    } catch (err) {
      setError(err.message || 'Prediction failed');
    } finally {
      setLoading(false);
    }
  };

  const predictionRows = useMemo(() => {
    if (!climate?.predictions) return [];
    return Object.entries(climate.predictions)
      .map(([name, value]) => ({ name, value }))
      .sort((a, b) => b.value - a.value);
  }, [climate]);

  /* ── Generate AI solutions ── */
  const generateSolutions = async () => {
    setSolLoading(true);
    setError('');
    try {
      const result = await getElpisSolutions(solScenario, true);
      setSolutions(result);
    } catch (err) {
      setError(err.message || 'Failed to generate solutions');
    } finally {
      setSolLoading(false);
    }
  };

  /* ════════════════════════════════════════════════════════ */
  return (
    <section className="rounded-3xl border border-white/10 bg-gradient-to-br from-white/[0.06] to-white/[0.02] p-5 md:p-6 space-y-4 max-w-6xl">
      {/* ── header ── */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <p className="text-[10px] uppercase tracking-[0.2em] text-cyan-400/80 font-medium">Elpis Predictive Intelligence</p>
          <h3 className="text-lg font-semibold text-slate-50 mt-0.5">ML-powered scenario analysis</h3>
        </div>
        <div className="flex gap-1.5">
          {[
            { key: 'predictions', label: 'Predictions' },
            { key: 'solutions', label: 'AI Solutions' },
            { key: 'explorer', label: 'Dataset Explorer' },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`text-xs font-medium px-3 py-1.5 rounded-lg border transition ${
                tab === t.key
                  ? 'bg-cyan-500/20 border-cyan-400/40 text-cyan-100'
                  : 'bg-white/5 border-white/10 text-slate-400 hover:text-slate-200'
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* ══════════ PREDICTIONS TAB ══════════ */}
      {tab === 'predictions' && (
        <div className="space-y-4">
          {/* ── control bar ── */}
          <Card className="p-4">
            <div className="flex flex-wrap items-end gap-4">
              <div className="flex-1 min-w-[140px] max-w-[200px]">
                <Label>Scenario</Label>
                <select
                  value={scenario}
                  onChange={(e) => setScenario(e.target.value)}
                  className="w-full bg-slate-900/70 border border-white/15 text-slate-100 text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-cyan-400/50"
                >
                  {SCENARIOS.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>

              <div className="flex-1 min-w-[180px] max-w-[260px]">
                <Label>Forest Country (optional)</Label>
                <select
                  value={country}
                  onChange={(e) => setCountry(e.target.value)}
                  className="w-full bg-slate-900/70 border border-white/15 text-slate-100 text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-cyan-400/50"
                >
                  <option value="">All countries (global avg)</option>
                  {countries.map((c) => (
                    <option key={c} value={c}>{c}</option>
                  ))}
                </select>
              </div>

              <button
                onClick={runPredictions}
                disabled={loading}
                className="px-5 py-2 rounded-lg font-semibold text-sm transition
                  bg-gradient-to-r from-cyan-500 to-blue-600 text-white
                  hover:from-cyan-400 hover:to-blue-500
                  disabled:opacity-50 disabled:cursor-not-allowed
                  shadow-lg shadow-cyan-500/20"
              >
                {loading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                    </svg>
                    Running...
                  </span>
                ) : (
                  'Run Prediction'
                )}
              </button>
            </div>
          </Card>

          {error && (
            <div className="rounded-xl border border-rose-300/30 bg-rose-500/10 px-3 py-2 text-rose-200 text-sm">
              {error}
            </div>
          )}

          {/* ── results (only shown after clicking Run) ── */}
          {!hasRun && !loading && (
            <Card className="p-8 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-full bg-cyan-500/15 border border-cyan-400/30 flex items-center justify-center mb-3">
                <svg className="w-6 h-6 text-cyan-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 13.5l10.5-11.25L12 10.5h8.25L9.75 21.75 12 13.5H3.75z" />
                </svg>
              </div>
              <p className="text-slate-300 text-sm">Select a scenario, optionally pick a country, then click <strong className="text-cyan-200">Run Prediction</strong></p>
            </Card>
          )}

          {hasRun && !loading && (
            <>
              {/* ── stat cards row ── */}
              <div className="grid sm:grid-cols-3 gap-3">
                <Card className="p-4">
                  <Label>Climate Risk</Label>
                  <span className={`inline-flex mt-1.5 px-3 py-1 rounded-full border text-sm font-bold ${badge(climate?.riskLevel)}`}>
                    {climate?.riskLevel || 'N/A'}
                  </span>
                  <p className="text-[11px] text-slate-400 mt-2">Avg index: {climate?.averageIndex ?? '—'}</p>
                </Card>

                <Card className="p-4">
                  <Label>Forest Forecast 2030</Label>
                  <p className="text-xl font-bold text-slate-50 mt-1">
                    {forest?.avgForest2030 != null ? Number(forest.avgForest2030).toLocaleString() : '—'}
                  </p>
                  <p className="text-[11px] text-slate-400 mt-1">
                    {forest?.country ? forest.country : 'Global average'} &middot; loss/yr: {forest?.deforestationRatePerYear ?? '—'}
                  </p>
                </Card>

                <Card className="p-4">
                  <Label>Combined Risk</Label>
                  <span className={`inline-flex mt-1.5 px-3 py-1 rounded-full border text-sm font-bold ${badge(combined?.overallRisk)}`}>
                    {combined?.overallRisk || 'N/A'}
                  </span>
                  <p className="text-[11px] text-slate-400 mt-2">Scenario: {combined?.scenario || scenario}</p>
                </Card>
              </div>

              {/* ── predictions table + simulation chart ── */}
              <div className="grid lg:grid-cols-2 gap-3">
                {/* model predictions */}
                <Card className="p-4">
                  <Label>Emission Model Outputs</Label>
                  <div className="mt-2 max-h-56 overflow-auto space-y-0.5">
                    {predictionRows.map((item) => (
                      <div key={item.name} className="flex items-center justify-between py-1.5 px-2 rounded-lg hover:bg-white/[0.04] transition">
                        <span className="text-sm text-slate-200 truncate mr-3">{item.name.replace('_model.pkl', '')}</span>
                        <span className="text-sm font-semibold text-cyan-200 tabular-nums">{Number(item.value).toFixed(3)}</span>
                      </div>
                    ))}
                    {predictionRows.length === 0 && (
                      <p className="text-xs text-slate-500 py-4 text-center">No model outputs</p>
                    )}
                  </div>
                </Card>

                {/* simulation chart */}
                <Card className="p-4">
                  <Label>Simulation (20 steps)</Label>
                  <div className="h-56 mt-2">
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={simulation}>
                        <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" />
                        <XAxis dataKey="step" tick={{ fill: '#94a3b8', fontSize: 10 }} />
                        <YAxis tick={{ fill: '#94a3b8', fontSize: 10 }} />
                        <Tooltip
                          contentStyle={{ backgroundColor: '#0f172a', border: '1px solid rgba(148,163,184,0.3)', borderRadius: 8, fontSize: 12 }}
                          labelStyle={{ color: '#e2e8f0' }}
                        />
                        <Line type="monotone" dataKey="predicted" stroke="#22d3ee" strokeWidth={2} dot={false} />
                      </LineChart>
                    </ResponsiveContainer>
                  </div>
                </Card>
              </div>

              {/* ── top forest losses ── */}
              {forest?.topLosses?.length > 0 && (
                <Card className="p-4">
                  <Label>Top Forest Loss Countries (2020 → 2030 predicted)</Label>
                  <div className="mt-2 grid sm:grid-cols-2 lg:grid-cols-5 gap-2">
                    {forest.topLosses.slice(0, 10).map((item) => (
                      <div key={item.country} className="rounded-xl bg-white/[0.03] border border-white/5 px-3 py-2">
                        <p className="text-xs font-medium text-slate-200 truncate">{item.country}</p>
                        <p className="text-[11px] text-rose-300 mt-0.5">{item.change > 0 ? '+' : ''}{item.change.toLocaleString()} (1000 ha)</p>
                      </div>
                    ))}
                  </div>
                </Card>
              )}
            </>
          )}
        </div>
      )}

      {/* ══════════ AI SOLUTIONS TAB ══════════ */}
      {tab === 'solutions' && (
        <div className="space-y-4">
          {/* control bar */}
          <Card className="p-4">
            <div className="flex flex-wrap items-end gap-4">
              <div className="flex-1 min-w-[140px] max-w-[200px]">
                <Label>Scenario</Label>
                <select
                  value={solScenario}
                  onChange={(e) => setSolScenario(e.target.value)}
                  className="w-full bg-slate-900/70 border border-white/15 text-slate-100 text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-cyan-400/50"
                >
                  {SCENARIOS.map((s) => (
                    <option key={s.value} value={s.value}>{s.label}</option>
                  ))}
                </select>
              </div>
              <button
                onClick={generateSolutions}
                disabled={solLoading}
                className="px-5 py-2 rounded-lg font-semibold text-sm transition
                  bg-gradient-to-r from-emerald-500 to-cyan-600 text-white
                  hover:from-emerald-400 hover:to-cyan-500
                  disabled:opacity-50 disabled:cursor-not-allowed
                  shadow-lg shadow-emerald-500/20"
              >
                {solLoading ? (
                  <span className="flex items-center gap-2">
                    <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                    </svg>
                    Analysing...
                  </span>
                ) : (
                  'Generate AI Solutions'
                )}
              </button>
            </div>
          </Card>

          {error && (
            <div className="rounded-xl border border-rose-300/30 bg-rose-500/10 px-3 py-2 text-rose-200 text-sm">{error}</div>
          )}

          {!solutions && !solLoading && (
            <Card className="p-8 flex flex-col items-center justify-center text-center">
              <div className="w-12 h-12 rounded-full bg-emerald-500/15 border border-emerald-400/30 flex items-center justify-center mb-3">
                <svg className="w-6 h-6 text-emerald-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M12 18v-5.25m0 0a6.01 6.01 0 001.5-.189m-1.5.189a6.01 6.01 0 01-1.5-.189m3.75 7.478a12.06 12.06 0 01-4.5 0m3.75 2.383a14.406 14.406 0 01-3 0M14.25 18v-.192c0-.983.658-1.823 1.508-2.316a7.5 7.5 0 10-7.517 0c.85.493 1.509 1.333 1.509 2.316V18" />
                </svg>
              </div>
              <p className="text-slate-300 text-sm">Pick a scenario and click <strong className="text-emerald-200">Generate AI Solutions</strong> to get automated recommendations</p>
            </Card>
          )}

          {solutions && !solLoading && (
            <>
              {/* summary strip */}
              <div className="grid sm:grid-cols-4 gap-3">
                <Card className="p-3 text-center">
                  <Label>Climate Risk</Label>
                  <span className={`inline-flex mt-1 px-2.5 py-0.5 rounded-full border text-xs font-bold ${badge(solutions.climateRisk)}`}>
                    {solutions.climateRisk}
                  </span>
                </Card>
                <Card className="p-3 text-center">
                  <Label>Emission Index</Label>
                  <p className="text-lg font-bold text-slate-50 mt-0.5">{solutions.emissionIndex}</p>
                </Card>
                <Card className="p-3 text-center">
                  <Label>Critical Areas</Label>
                  <p className="text-lg font-bold text-rose-300 mt-0.5">{solutions.criticalAreas}</p>
                </Card>
                <Card className="p-3 text-center">
                  <Label>Total Actions</Label>
                  <p className="text-lg font-bold text-cyan-200 mt-0.5">{solutions.totalActions}</p>
                </Card>
              </div>

              {/* solution cards */}
              <div className="space-y-3">
                {(solutions.solutions || []).map((sol, idx) => {
                  const uc = urgencyColor(sol.urgency);
                  return (
                    <Card key={idx} className={`p-4 border ${uc.bg}`}>
                      <div className="flex items-start gap-3">
                        <div className={`mt-0.5 flex-shrink-0 ${uc.text}`}>
                          <SolIcon name={sol.icon} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <h4 className="text-sm font-semibold text-slate-100">{sol.title}</h4>
                            <div className="flex items-center gap-2 flex-shrink-0">
                              <div className="w-20 h-1.5 rounded-full bg-white/10 overflow-hidden">
                                <div className={`h-full rounded-full ${uc.bar}`} style={{ width: `${sol.urgency}%` }} />
                              </div>
                              <span className={`text-[10px] font-bold tabular-nums ${uc.text}`}>{sol.urgency}</span>
                            </div>
                          </div>
                          <ul className="space-y-1">
                            {sol.actions.map((action, ai) => (
                              <li key={ai} className="flex items-start gap-2 text-sm text-slate-300">
                                <span className={`mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0 ${uc.bar}`} />
                                {action}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </Card>
                  );
                })}
              </div>

              {/* affected countries */}
              {(solutions.worstCountries?.length > 0 || solutions.bestCountries?.length > 0) && (
                <div className="grid sm:grid-cols-2 gap-3">
                  {solutions.worstCountries?.length > 0 && (
                    <Card className="p-4">
                      <Label>Highest Forest Loss</Label>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {solutions.worstCountries.map((c) => (
                          <span key={c} className="text-xs px-2.5 py-1 rounded-full bg-rose-500/15 border border-rose-400/30 text-rose-200">{c}</span>
                        ))}
                      </div>
                    </Card>
                  )}
                  {solutions.bestCountries?.length > 0 && (
                    <Card className="p-4">
                      <Label>Showing Forest Growth</Label>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        {solutions.bestCountries.map((c) => (
                          <span key={c} className="text-xs px-2.5 py-1 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-200">{c}</span>
                        ))}
                      </div>
                    </Card>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* ══════════ EXPLORER TAB ══════════ */}
      {tab === 'explorer' && (
        <Card className="p-4">
          <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
            <Label>Elpis Dataset Preview</Label>
            <select
              value={selectedDataset}
              onChange={(e) => setSelectedDataset(e.target.value)}
              className="bg-slate-900/70 border border-white/15 text-slate-100 text-sm rounded-lg px-3 py-2 focus:outline-none focus:border-cyan-400/50"
            >
              {datasets.map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
          </div>
          <div className="overflow-auto max-h-64 border border-white/10 rounded-xl">
            <table className="w-full text-xs">
              <thead className="sticky top-0 bg-slate-900/95">
                <tr>
                  {(preview?.columns || []).map((col) => (
                    <th key={col} className="text-left px-3 py-2 text-slate-300 border-b border-white/10 whitespace-nowrap">{col}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(preview?.sample || []).map((row, i) => (
                  <tr key={i} className="border-b border-white/5 hover:bg-white/[0.03]">
                    {(preview?.columns || []).map((col) => (
                      <td key={`${i}-${col}`} className="px-3 py-1.5 text-slate-200 whitespace-nowrap">
                        {row[col] == null ? '—' : String(row[col])}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {preview && (
            <p className="text-[10px] text-slate-500 mt-2">{preview.rows} total rows &middot; {preview.columns?.length} columns</p>
          )}
        </Card>
      )}
    </section>
  );
};

export default ElpisPredictionPanel;
