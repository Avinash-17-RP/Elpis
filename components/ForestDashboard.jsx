import React, { useEffect, useMemo, useState } from 'react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { emptyForestPayload, loadForestDashboardData } from '../services/forestApi';

const GREEN_PALETTE = ['#1a6b3c', '#2d9b5e', '#52c97f', '#80dfa0', '#b4efc8', '#d4f5de', '#6ab187', '#3d8b5e', '#0f4c28', '#4caf7d'];
const LOSS_COLOR = '#e05c3a';
const GAIN_COLOR = '#2d9b5e';
const TABS = ['overview', 'trends', 'changes', 'explorer'];

const fmt = (n) => {
  if (!Number.isFinite(n)) return '0';
  if (Math.abs(n) >= 1000000) return `${(n / 1000000).toFixed(1)}M`;
  if (Math.abs(n) >= 1000) return `${(n / 1000).toFixed(0)}K`;
  return n.toFixed(0);
};

const fmtFull = (n) => {
  if (!Number.isFinite(n)) return '0';
  return n.toLocaleString(undefined, { maximumFractionDigits: 0 });
};

const byCountry = (rows, country) => rows.find((row) => row.country === country);

const cardStyle = {
  background: 'linear-gradient(135deg, #0f2d1a, #163a22)',
  border: '1px solid #2a5c38',
  borderRadius: 12,
  padding: '20px 22px',
};

const panelStyle = {
  background: '#0f2d1a',
  border: '1px solid #2a5c38',
  borderRadius: 12,
  padding: 20,
};

const ForestDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [payload, setPayload] = useState(emptyForestPayload);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [selectedCountries, setSelectedCountries] = useState(['Brazil', 'Russian Federation', 'Canada', 'China', 'Indonesia']);
  const [searchQuery, setSearchQuery] = useState('');
  const [showDropdown, setShowDropdown] = useState(false);

  useEffect(() => {
    let mounted = true;
    loadForestDashboardData()
      .then((data) => {
        if (!mounted) return;
        setPayload(data);
        setLoading(false);
      })
      .catch((err) => {
        if (!mounted) return;
        setError(err.message || 'Failed to load forest data');
        setLoading(false);
      });

    return () => {
      mounted = false;
    };
  }, []);

  const rows = payload.data;
  const years = payload.years;

  const allCountries = useMemo(() => rows.map((d) => d.country).sort(), [rows]);

  useEffect(() => {
    if (!rows.length) return;
    setSelectedCountries((prev) => {
      const valid = prev.filter((country) => allCountries.includes(country));
      if (valid.length > 0) return valid;
      return allCountries.slice(0, 5);
    });
  }, [rows, allCountries]);

  const filteredDropdown = useMemo(
    () =>
      allCountries
        .filter(
          (country) =>
            country.toLowerCase().includes(searchQuery.toLowerCase()) &&
            !selectedCountries.includes(country)
        )
        .slice(0, 10),
    [searchQuery, allCountries, selectedCountries]
  );

  const globalTrend = useMemo(
    () =>
      years.map((year, index) => ({
        year,
        total: Math.round(rows.reduce((sum, d) => sum + (d.values[index] || 0), 0)),
      })),
    [rows, years]
  );

  const top10_2020 = useMemo(
    () =>
      [...rows]
        .filter((d) => Number.isFinite(d.values[4]))
        .sort((a, b) => b.values[4] - a.values[4])
        .slice(0, 10)
        .map((d) => ({
          name: d.country.length > 20 ? `${d.country.slice(0, 18)}...` : d.country,
          value: d.values[4],
          fullName: d.country,
        })),
    [rows]
  );

  const netChange = useMemo(
    () =>
      rows
        .filter((d) => Number.isFinite(d.values[0]) && Number.isFinite(d.values[4]))
        .map((d) => ({ country: d.country, change: d.values[4] - d.values[0] }))
        .sort((a, b) => a.change - b.change),
    [rows]
  );

  const top5Loss = netChange.slice(0, 5);
  const top5Gain = netChange.slice(-5).reverse();

  const trendData = useMemo(
    () =>
      years.map((year, index) => {
        const point = { year };
        selectedCountries.forEach((country) => {
          const item = byCountry(rows, country);
          if (item) point[country] = item.values[index];
        });
        return point;
      }),
    [rows, years, selectedCountries]
  );

  const propBuckets = useMemo(() => {
    const buckets = { '0-10%': 0, '10-25%': 0, '25-50%': 0, '50-75%': 0, '75-100%': 0 };
    rows.forEach((item) => {
      if (!Number.isFinite(item.proportion)) return;
      if (item.proportion < 10) buckets['0-10%'] += 1;
      else if (item.proportion < 25) buckets['10-25%'] += 1;
      else if (item.proportion < 50) buckets['25-50%'] += 1;
      else if (item.proportion < 75) buckets['50-75%'] += 1;
      else buckets['75-100%'] += 1;
    });

    return Object.entries(buckets).map(([name, value]) => ({ name, value }));
  }, [rows]);

  const highestProp = useMemo(
    () => [...rows].filter((d) => Number.isFinite(d.proportion)).sort((a, b) => b.proportion - a.proportion)[0],
    [rows]
  );

  if (loading) {
    return (
      <section className="rounded-3xl border border-white/10 bg-slate-900/70 p-6">
        <p className="text-slate-200 text-sm">Loading forest dashboard...</p>
      </section>
    );
  }

  if (error) {
    return (
      <section className="rounded-3xl border border-rose-300/30 bg-rose-900/20 p-6">
        <p className="text-rose-100 text-sm">{error}</p>
        <p className="text-rose-200/80 text-xs mt-1">
          Ensure Python is installed and the file `forest_dashboard_fixed (1).py` can run.
        </p>
      </section>
    );
  }

  return (
    <section style={{ background: '#0a1f12', borderRadius: 16, overflow: 'hidden', border: '1px solid #2d6b40' }}>
      <div style={{ background: 'linear-gradient(135deg, #0d2b18 0%, #1a4d2e 50%, #0d2b18 100%)', borderBottom: '1px solid #2d6b40', padding: '24px 28px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 14, marginBottom: 8 }}>
          <div style={{ fontSize: 30 }}>🌲</div>
          <div>
            <h2 style={{ margin: 0, fontSize: 24, fontWeight: 'bold', color: '#7ee8a2', letterSpacing: 0.5 }}>Global Forest Intelligence</h2>
            <p style={{ margin: 0, fontSize: 12, color: '#86b899', letterSpacing: 1.5, textTransform: 'uppercase' }}>
              Environmental Area Analysis · 1990 - 2020 · {payload.meta.countries} Countries
            </p>
          </div>
        </div>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 16 }}>
          {TABS.map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                padding: '8px 16px',
                borderRadius: 6,
                border: 'none',
                cursor: 'pointer',
                fontSize: 13,
                letterSpacing: 0.7,
                textTransform: 'capitalize',
                background: activeTab === tab ? '#2d9b5e' : 'transparent',
                color: activeTab === tab ? '#fff' : '#86b899',
                fontWeight: activeTab === tab ? 'bold' : 'normal',
              }}
            >
              {tab === 'overview' ? 'Overview' : tab === 'trends' ? 'Trends' : tab === 'changes' ? 'Gains & Losses' : 'Explorer'}
            </button>
          ))}
        </div>
      </div>

      <div style={{ padding: '24px 28px', color: '#e8f5ec' }}>
        {activeTab === 'overview' && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(210px,1fr))', gap: 16, marginBottom: 24 }}>
              {[
                {
                  label: 'Total Forest Area 2020',
                  value: `${(payload.meta.totalForest2020 / 1000).toFixed(0)}M km2`,
                  sub: 'thousand km2',
                  icon: '🌍',
                },
                {
                  label: 'Net Change 1990-2020',
                  value: `${payload.meta.netGlobal > 0 ? '+' : ''}${fmtFull(payload.meta.netGlobal)}`,
                  sub: 'thousand km2',
                  icon: payload.meta.netGlobal < 0 ? '📉' : '📈',
                  bad: payload.meta.netGlobal < 0,
                },
                { label: 'Countries Analyzed', value: String(payload.meta.countries), sub: 'nations tracked', icon: '🏳️' },
                {
                  label: 'Highest Forest Cover',
                  value: highestProp ? highestProp.country.slice(0, 16) : 'N/A',
                  sub: highestProp ? `${highestProp.proportion}% of land` : '-',
                  icon: '🏆',
                },
              ].map((card) => (
                <div key={card.label} style={cardStyle}>
                  <div style={{ fontSize: 24, marginBottom: 8 }}>{card.icon}</div>
                  <div style={{ fontSize: 20, fontWeight: 'bold', color: card.bad ? '#e07a5f' : '#7ee8a2', marginBottom: 4 }}>{card.value}</div>
                  <div style={{ fontSize: 11, color: '#86b899', textTransform: 'uppercase', letterSpacing: 1 }}>{card.label}</div>
                  <div style={{ fontSize: 11, color: '#557a65', marginTop: 2 }}>{card.sub}</div>
                </div>
              ))}
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1.6fr 1fr', gap: 20, marginBottom: 20 }}>
              <div style={panelStyle}>
                <h3 style={{ margin: '0 0 16px', color: '#7ee8a2', fontSize: 15 }}>Global Forest Area Over Time</h3>
                <ResponsiveContainer width="100%" height={240}>
                  <LineChart data={globalTrend}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1a4d2e" />
                    <XAxis dataKey="year" stroke="#557a65" tick={{ fill: '#86b899', fontSize: 12 }} />
                    <YAxis stroke="#557a65" tick={{ fill: '#86b899', fontSize: 11 }} tickFormatter={(v) => `${(v / 1000).toFixed(0)}M`} />
                    <Tooltip
                      contentStyle={{ background: '#0d2b18', border: '1px solid #2a5c38', borderRadius: 8, color: '#e8f5ec' }}
                      formatter={(v) => [`${fmtFull(v)} thousand km2`, 'Forest Area']}
                    />
                    <Line type="monotone" dataKey="total" stroke="#52c97f" strokeWidth={3} dot={{ fill: '#52c97f', r: 4 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>

              <div style={panelStyle}>
                <h3 style={{ margin: '0 0 16px', color: '#7ee8a2', fontSize: 15 }}>Countries by Forest Cover %</h3>
                <ResponsiveContainer width="100%" height={240}>
                  <PieChart>
                    <Pie data={propBuckets} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={78} label={({ name, value }) => `${name}: ${value}`}>
                      {propBuckets.map((_, i) => (
                        <Cell key={i} fill={GREEN_PALETTE[i % GREEN_PALETTE.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ background: '#0d2b18', border: '1px solid #2a5c38', color: '#e8f5ec' }} />
                  </PieChart>
                </ResponsiveContainer>
              </div>
            </div>

            <div style={panelStyle}>
              <h3 style={{ margin: '0 0 16px', color: '#7ee8a2', fontSize: 15 }}>Top 10 Largest Forest Nations (2020)</h3>
              <ResponsiveContainer width="100%" height={280}>
                <BarChart data={top10_2020} layout="vertical" margin={{ left: 20 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1a4d2e" horizontal={false} />
                  <XAxis type="number" stroke="#557a65" tick={{ fill: '#86b899', fontSize: 11 }} tickFormatter={fmt} />
                  <YAxis type="category" dataKey="name" width={160} stroke="#557a65" tick={{ fill: '#b4efc8', fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ background: '#0d2b18', border: '1px solid #2a5c38', color: '#e8f5ec' }}
                    formatter={(v, _n, payloadPoint) => [`${fmtFull(v)} thousand km2`, payloadPoint.payload.fullName]}
                  />
                  <Bar dataKey="value" radius={[0, 4, 4, 0]}>
                    {top10_2020.map((_, i) => (
                      <Cell key={i} fill={GREEN_PALETTE[i % GREEN_PALETTE.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {activeTab === 'trends' && (
          <>
            <div style={{ ...panelStyle, marginBottom: 20 }}>
              <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16, gap: 12, flexWrap: 'wrap' }}>
                <h3 style={{ margin: 0, color: '#7ee8a2', fontSize: 15 }}>Forest Area Trend by Country</h3>
                <div style={{ position: 'relative' }}>
                  <input
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowDropdown(true);
                    }}
                    onFocus={() => setShowDropdown(true)}
                    placeholder="Add country..."
                    style={{ background: '#163a22', border: '1px solid #2a5c38', borderRadius: 6, padding: '6px 12px', color: '#e8f5ec', fontSize: 13, width: 190 }}
                  />
                  {showDropdown && filteredDropdown.length > 0 && (
                    <div style={{ position: 'absolute', top: '100%', right: 0, background: '#0f2d1a', border: '1px solid #2a5c38', borderRadius: 8, zIndex: 10, width: 230, maxHeight: 200, overflowY: 'auto' }}>
                      {filteredDropdown.map((country) => (
                        <div
                          key={country}
                          onClick={() => {
                            setSelectedCountries((prev) => [...prev, country]);
                            setSearchQuery('');
                            setShowDropdown(false);
                          }}
                          style={{ padding: '8px 14px', cursor: 'pointer', fontSize: 13, color: '#b4efc8', borderBottom: '1px solid #1a4d2e' }}
                        >
                          {country}
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, marginBottom: 16 }}>
                {selectedCountries.map((country, i) => (
                  <span
                    key={country}
                    style={{ background: `${GREEN_PALETTE[i % GREEN_PALETTE.length]}33`, border: `1px solid ${GREEN_PALETTE[i % GREEN_PALETTE.length]}`, borderRadius: 20, padding: '3px 12px', fontSize: 12, color: '#e8f5ec', display: 'flex', alignItems: 'center', gap: 6 }}
                  >
                    {country}
                    <span onClick={() => setSelectedCountries((prev) => prev.filter((x) => x !== country))} style={{ cursor: 'pointer', opacity: 0.7 }}>
                      x
                    </span>
                  </span>
                ))}
              </div>

              <ResponsiveContainer width="100%" height={320}>
                <LineChart data={trendData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#1a4d2e" />
                  <XAxis dataKey="year" stroke="#557a65" tick={{ fill: '#86b899', fontSize: 12 }} />
                  <YAxis stroke="#557a65" tick={{ fill: '#86b899', fontSize: 11 }} tickFormatter={fmt} />
                  <Tooltip
                    contentStyle={{ background: '#0d2b18', border: '1px solid #2a5c38', color: '#e8f5ec' }}
                    formatter={(v) => [`${fmtFull(v)} thousand km2`]}
                  />
                  <Legend wrapperStyle={{ color: '#86b899', fontSize: 12 }} />
                  {selectedCountries.map((country, i) => (
                    <Line key={country} type="monotone" dataKey={country} stroke={GREEN_PALETTE[i % GREEN_PALETTE.length]} strokeWidth={2.5} dot={{ r: 3 }} connectNulls />
                  ))}
                </LineChart>
              </ResponsiveContainer>
            </div>

            <div style={panelStyle}>
              <h3 style={{ margin: '0 0 16px', color: '#7ee8a2', fontSize: 15 }}>Side-by-Side Comparison (2020)</h3>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart
                  data={selectedCountries.map((country) => {
                    const item = byCountry(rows, country);
                    return { name: country.length > 18 ? `${country.slice(0, 16)}...` : country, value: item?.values[4] || 0 };
                  })}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#1a4d2e" />
                  <XAxis dataKey="name" stroke="#557a65" tick={{ fill: '#86b899', fontSize: 11 }} />
                  <YAxis stroke="#557a65" tick={{ fill: '#86b899', fontSize: 11 }} tickFormatter={fmt} />
                  <Tooltip
                    contentStyle={{ background: '#0d2b18', border: '1px solid #2a5c38', color: '#e8f5ec' }}
                    formatter={(v) => [`${fmtFull(v)} thousand km2`, 'Forest Area 2020']}
                  />
                  <Bar dataKey="value" radius={[4, 4, 0, 0]}>
                    {selectedCountries.map((_, i) => (
                      <Cell key={i} fill={GREEN_PALETTE[i % GREEN_PALETTE.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {activeTab === 'changes' && (
          <>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(320px,1fr))', gap: 20, marginBottom: 20 }}>
              <div style={panelStyle}>
                <h3 style={{ margin: '0 0 16px', color: '#e07a5f', fontSize: 15 }}>Greatest Forest Loss (1990-2020)</h3>
                {top5Loss.map((item) => (
                  <div key={item.country} style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 13, color: '#e8f5ec' }}>{item.country.length > 30 ? `${item.country.slice(0, 28)}...` : item.country}</span>
                      <span style={{ fontSize: 13, color: '#e07a5f', fontWeight: 'bold' }}>{fmtFull(Math.round(item.change))}</span>
                    </div>
                    <div style={{ background: '#163a22', borderRadius: 4, height: 8, overflow: 'hidden' }}>
                      <div style={{ height: '100%', background: LOSS_COLOR, width: `${(Math.abs(item.change) / Math.abs(top5Loss[0]?.change || 1)) * 100}%`, borderRadius: 4 }} />
                    </div>
                  </div>
                ))}
              </div>

              <div style={panelStyle}>
                <h3 style={{ margin: '0 0 16px', color: '#52c97f', fontSize: 15 }}>Greatest Forest Gain (1990-2020)</h3>
                {top5Gain.map((item) => (
                  <div key={item.country} style={{ marginBottom: 12 }}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 4 }}>
                      <span style={{ fontSize: 13, color: '#e8f5ec' }}>{item.country.length > 30 ? `${item.country.slice(0, 28)}...` : item.country}</span>
                      <span style={{ fontSize: 13, color: '#52c97f', fontWeight: 'bold' }}>+{fmtFull(Math.round(item.change))}</span>
                    </div>
                    <div style={{ background: '#163a22', borderRadius: 4, height: 8, overflow: 'hidden' }}>
                      <div style={{ height: '100%', background: GAIN_COLOR, width: `${(item.change / (top5Gain[0]?.change || 1)) * 100}%`, borderRadius: 4 }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div style={panelStyle}>
              <h3 style={{ margin: '0 0 16px', color: '#7ee8a2', fontSize: 15 }}>Net Change 1990-2020: Biggest Movers</h3>
              <ResponsiveContainer width="100%" height={340}>
                <BarChart
                  data={[...top5Loss, ...top5Gain.slice().reverse()].map((item) => ({
                    name: item.country.length > 22 ? `${item.country.slice(0, 20)}...` : item.country,
                    change: Math.round(item.change),
                  }))}
                  layout="vertical"
                  margin={{ left: 30 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="#1a4d2e" horizontal={false} />
                  <XAxis type="number" stroke="#557a65" tick={{ fill: '#86b899', fontSize: 11 }} tickFormatter={(v) => (v >= 0 ? `+${fmt(v)}` : fmt(v))} />
                  <YAxis type="category" dataKey="name" width={170} stroke="#557a65" tick={{ fill: '#b4efc8', fontSize: 11 }} />
                  <Tooltip
                    contentStyle={{ background: '#0d2b18', border: '1px solid #2a5c38', color: '#e8f5ec' }}
                    formatter={(v) => [`${v > 0 ? '+' : ''}${fmtFull(v)} thousand km2`, 'Net Change']}
                  />
                  <Bar dataKey="change" radius={[0, 4, 4, 0]}>
                    {[...top5Loss, ...top5Gain.slice().reverse()].map((item, i) => (
                      <Cell key={i} fill={item.change < 0 ? LOSS_COLOR : GAIN_COLOR} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}

        {activeTab === 'explorer' && (
          <div style={panelStyle}>
            <h3 style={{ margin: '0 0 6px', color: '#7ee8a2', fontSize: 15 }}>All Countries - Forest Area & Proportion (2020)</h3>
            <p style={{ margin: '0 0 16px', color: '#86b899', fontSize: 12 }}>Sorted by 2020 forest area descending.</p>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13 }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid #2a5c38' }}>
                    {['#', 'Country', '1990', '2000', '2010', '2015', '2020', 'Cover %', 'Trend'].map((header) => (
                      <th key={header} style={{ padding: '8px 12px', textAlign: 'left', color: '#52c97f', fontWeight: 'bold', whiteSpace: 'nowrap' }}>
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[...rows]
                    .filter((d) => Number.isFinite(d.values[4]))
                    .sort((a, b) => b.values[4] - a.values[4])
                    .map((item, i) => {
                      const change = Number.isFinite(item.values[0]) ? item.values[4] - item.values[0] : null;
                      const trend = change === null ? '-' : change > 100 ? '▲' : change < -100 ? '▼' : '→';
                      const trendColor = change > 100 ? '#52c97f' : change < -100 ? '#e07a5f' : '#86b899';
                      return (
                        <tr key={item.country} style={{ borderBottom: '1px solid #1a4d2e', background: i % 2 === 0 ? 'transparent' : '#0d2b1888' }}>
                          <td style={{ padding: '7px 12px', color: '#557a65' }}>{i + 1}</td>
                          <td style={{ padding: '7px 12px', color: '#e8f5ec', fontWeight: i < 10 ? 'bold' : 'normal' }}>{item.country}</td>
                          {item.values.map((value, idx) => (
                            <td key={idx} style={{ padding: '7px 12px', color: '#b4efc8', textAlign: 'right' }}>
                              {Number.isFinite(value) ? fmtFull(value) : '-'}
                            </td>
                          ))}
                          <td style={{ padding: '7px 12px', color: '#86b899', textAlign: 'right' }}>
                            {Number.isFinite(item.proportion) ? `${item.proportion}%` : '-'}
                          </td>
                          <td style={{ padding: '7px 12px', color: trendColor, textAlign: 'center', fontSize: 16 }}>{trend}</td>
                        </tr>
                      );
                    })}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>

      <div style={{ textAlign: 'center', padding: 14, color: '#2d6b40', fontSize: 11 }}>
        Data: FAO Global Forest Resources Assessment · Areas shown in thousand km2
      </div>
    </section>
  );
};

export default ForestDashboard;
