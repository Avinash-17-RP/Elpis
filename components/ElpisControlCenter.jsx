import { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import {
  fetchElpisClimate,
  fetchElpisCombined,
  fetchElpisDatasetPreview,
  fetchElpisDatasets,
  fetchElpisForest,
  fetchElpisSimulation,
} from '../services/elpisApi';

const scenarioOptions = [
  { value: 'current', label: 'Current Trajectory' },
  { value: 'industrial_growth', label: 'Industrial Growth' },
  { value: 'green_transition', label: 'Green Transition' },
];

const riskClass = {
  HIGH: 'bg-rose-500/20 text-rose-200 border-rose-300/40',
  MEDIUM: 'bg-amber-500/20 text-amber-200 border-amber-300/40',
  LOW: 'bg-emerald-500/20 text-emerald-200 border-emerald-300/40',
  UNKNOWN: 'bg-slate-500/20 text-slate-200 border-slate-300/40',
};

const numberFmt = (value) => {
  const n = Number(value);
  if (!Number.isFinite(n)) return '--';
  return n.toLocaleString(undefined, { maximumFractionDigits: 2 });
};

const ElpisControlCenter = () => {
  const [loading, setLoading] = useState(true);
  const [scenario, setScenario] = useState('current');
  const [datasets, setDatasets] = useState([]);
  const [dataset, setDataset] = useState('');
  const [preview, setPreview] = useState({ columns: [], rows: [], rowCount: 0, limit: 12 });
  const [climate, setClimate] = useState({ predictions: {}, averageIndex: 0, riskLevel: 'UNKNOWN', modelCount: 0 });
  const [forest, setForest] = useState({ trend: [], topLosses: [], avgForest2030: 0, deforestationRatePerYear: 0 });
  const [combined, setCombined] = useState({ overallRisk: 'UNKNOWN', timestamp: null });
  const [simulation, setSimulation] = useState({ history: [], steps: 12 });

  useEffect(() => {
    let isMounted = true;

    const bootstrap = async () => {
      setLoading(true);
      const [datasetPayload, climatePayload, forestPayload, combinedPayload, simulationPayload] = await Promise.all([
        fetchElpisDatasets(),
        fetchElpisClimate(scenario),
        fetchElpisForest(),
        fetchElpisCombined(scenario),
        fetchElpisSimulation(scenario, 12),
      ]);

      if (!isMounted) return;

      setDatasets(datasetPayload.datasets || []);
      const firstDataset = (datasetPayload.datasets || [])[0] || '';
      setDataset(firstDataset);
      setClimate(climatePayload);
      setForest(forestPayload);
      setCombined(combinedPayload);
      setSimulation(simulationPayload);
      setLoading(false);
    };

    bootstrap();

    return () => {
      isMounted = false;
    };
  }, []);

  useEffect(() => {
    let isMounted = true;

    const refreshScenario = async () => {
      const [climatePayload, combinedPayload, simulationPayload] = await Promise.all([
        fetchElpisClimate(scenario),
        fetchElpisCombined(scenario),
        fetchElpisSimulation(scenario, 12),
      ]);

      if (!isMounted) return;

      setClimate(climatePayload);
      setCombined(combinedPayload);
      setSimulation(simulationPayload);
    };

    refreshScenario();

    return () => {
      isMounted = false;
    };
  }, [scenario]);

  useEffect(() => {
    let isMounted = true;

    const refreshPreview = async () => {
      if (!dataset) {
        setPreview({ columns: [], rows: [], rowCount: 0, limit: 12 });
        return;
      }

      const payload = await fetchElpisDatasetPreview(dataset, 12);
      if (!isMounted) return;
      setPreview(payload);
    };

    refreshPreview();

    return () => {
      isMounted = false;
    };
  }, [dataset]);

  const predictionRows = useMemo(() => {
    return Object.entries(climate?.predictions || {}).map(([model, value]) => ({
      model,
      value: Number(value) || 0,
    }));
  }, [climate]);

  const topLosses = useMemo(() => {
    if (!Array.isArray(forest?.topLosses)) return [];
    return forest.topLosses.slice(0, 8).map((row) => ({
      country: row.country,
      change: Number(row.change) || 0,
    }));
  }, [forest]);

  const previewColumns = useMemo(() => (preview.columns || []).slice(0, 6), [preview]);

  return (
    <section className="rounded-2xl p-5 bg-white/5 border border-white/10 chart-card space-y-5">
      <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-slate-400">Elpis Intelligence Core</p>
          <h3 className="text-lg font-semibold text-slate-50">Model-backed climate, forest, and simulation control center</h3>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {scenarioOptions.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setScenario(item.value)}
              className={`px-3 py-1.5 rounded-full text-xs border transition ${
                scenario === item.value
                  ? 'bg-cyan-500/25 text-cyan-100 border-cyan-300/60'
                  : 'bg-white/5 text-slate-300 border-white/15 hover:bg-white/10'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {loading ? <p className="text-sm text-slate-300">Loading Elpis modules...</p> : null}

      <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-3">
        <div className="bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2">
          <p className="text-xs text-slate-400 uppercase tracking-[0.15em]">Overall Risk</p>
          <p className="mt-2">
            <span className={`inline-flex px-2 py-1 rounded-md border text-xs font-semibold ${riskClass[combined?.overallRisk] || riskClass.UNKNOWN}`}>
              {combined?.overallRisk || 'UNKNOWN'}
            </span>
          </p>
        </div>
        <div className="bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2">
          <p className="text-xs text-slate-400 uppercase tracking-[0.15em]">Climate Avg Index</p>
          <p className="text-lg font-semibold text-cyan-100 mt-1">{numberFmt(climate?.averageIndex)}</p>
        </div>
        <div className="bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2">
          <p className="text-xs text-slate-400 uppercase tracking-[0.15em]">Deforestation / Year</p>
          <p className="text-lg font-semibold text-emerald-100 mt-1">{numberFmt(forest?.deforestationRatePerYear)}</p>
        </div>
        <div className="bg-slate-900/40 border border-white/10 rounded-xl px-3 py-2">
          <p className="text-xs text-slate-400 uppercase tracking-[0.15em]">Avg Forest 2030</p>
          <p className="text-lg font-semibold text-amber-100 mt-1">{numberFmt(forest?.avgForest2030)}</p>
        </div>
      </div>

      <div className="grid xl:grid-cols-2 gap-5">
        <div className="bg-slate-900/35 border border-white/10 rounded-xl p-3">
          <div className="flex items-center justify-between mb-2">
            <p className="text-sm text-slate-200 font-medium">Climate Model Outputs</p>
            <span className={`text-xs px-2 py-1 rounded-md border ${riskClass[climate?.riskLevel] || riskClass.UNKNOWN}`}>{climate?.riskLevel || 'UNKNOWN'}</span>
          </div>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={predictionRows} margin={{ top: 10, right: 12, left: -18, bottom: 16 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="model" angle={-16} textAnchor="end" interval={0} height={50} tick={{ fill: '#cbd5e1', fontSize: 10 }} />
                <YAxis tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }} />
                <Bar dataKey="value" fill="#38bdf8" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900/35 border border-white/10 rounded-xl p-3">
          <p className="text-sm text-slate-200 font-medium mb-2">Forest Trend + 2030 Projection</p>
          <div className="h-60">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={Array.isArray(forest?.trend) ? forest.trend : []} margin={{ top: 8, right: 10, left: -10, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="year" tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                <YAxis tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }} />
                <Line type="monotone" dataKey="value" stroke="#4ade80" strokeWidth={2.5} dot={{ r: 3 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid xl:grid-cols-2 gap-5">
        <div className="bg-slate-900/35 border border-white/10 rounded-xl p-3">
          <p className="text-sm text-slate-200 font-medium mb-2">Scenario Simulation (Predicted vs Observed)</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={Array.isArray(simulation?.history) ? simulation.history : []} margin={{ top: 8, right: 10, left: -10, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" />
                <XAxis dataKey="step" tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                <YAxis tick={{ fill: '#cbd5e1', fontSize: 11 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }} />
                <Legend wrapperStyle={{ color: '#cbd5e1' }} />
                <Line type="monotone" dataKey="predicted" stroke="#f59e0b" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="observed" stroke="#22d3ee" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="bg-slate-900/35 border border-white/10 rounded-xl p-3">
          <p className="text-sm text-slate-200 font-medium mb-2">Top Projected Forest Losses</p>
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={topLosses} layout="vertical" margin={{ top: 8, right: 10, left: 16, bottom: 8 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#334155" horizontal={false} />
                <XAxis type="number" tick={{ fill: '#cbd5e1', fontSize: 10 }} />
                <YAxis type="category" dataKey="country" width={120} tick={{ fill: '#cbd5e1', fontSize: 10 }} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', border: '1px solid #334155' }} />
                <Bar dataKey="change" fill="#fb7185" radius={[0, 4, 4, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="bg-slate-900/35 border border-white/10 rounded-xl p-3 space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
          <p className="text-sm text-slate-200 font-medium">Dataset Explorer</p>
          <div className="flex items-center gap-2">
            <span className="text-xs text-slate-400">CSV files: {datasets.length}</span>
            <select
              value={dataset}
              onChange={(event) => setDataset(event.target.value)}
              className="bg-slate-950 border border-white/15 rounded-md text-xs px-2 py-1 text-slate-200"
            >
              {datasets.length === 0 ? <option value="">No datasets</option> : null}
              {datasets.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="min-w-full text-xs text-slate-200">
            <thead>
              <tr className="text-slate-400 border-b border-white/10">
                {previewColumns.map((col) => (
                  <th key={col} className="text-left font-medium px-2 py-2 whitespace-nowrap">
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(preview.rows || []).slice(0, 10).map((row, idx) => (
                <tr key={`${dataset}-${idx}`} className="border-b border-white/5">
                  {previewColumns.map((col) => (
                    <td key={`${col}-${idx}`} className="px-2 py-1.5 whitespace-nowrap text-slate-300">
                      {row[col] == null ? '--' : String(row[col])}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
          {previewColumns.length === 0 ? <p className="text-xs text-slate-400 py-3">No preview available for this dataset.</p> : null}
        </div>
      </div>
    </section>
  );
};

export default ElpisControlCenter;
