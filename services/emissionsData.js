import { apiUrl } from './http';

const cleanseNumber = (value) => {
  if (value === undefined || value === null) return null;
  const trimmed = String(value).replace(/[…]/g, '...').trim();
  if (trimmed === '' || trimmed === '...' || trimmed === '…') return null;
  const num = parseFloat(trimmed);
  return Number.isFinite(num) ? num : null;
};

const parseCsv = (text) => {
  const lines = text.split(/\r?\n/).filter((line) => line.trim().length > 0);
  if (lines.length === 0) return [];
  const header = lines[0].split(',').map((h) => h.trim());

  return lines.slice(1).map((line) => {
    const cells = line.split(',');
    if (cells[cells.length - 1] === '') cells.pop();
    const [country, latestYear, ch4, ch4PerCapita, ch4Change, n2o, n2oPerCapita, n2oChange] = cells;
    return {
      country: country?.trim() || 'Unknown',
      latestYear: latestYear ? Number(latestYear) : null,
      ch4: cleanseNumber(ch4),
      ch4PerCapita: cleanseNumber(ch4PerCapita),
      ch4Change: cleanseNumber(ch4Change),
      n2o: cleanseNumber(n2o),
      n2oPerCapita: cleanseNumber(n2oPerCapita),
      n2oChange: cleanseNumber(n2oChange),
    };
  });
};

const computeSummary = (rows) => {
  const validCh4 = rows.filter((r) => r.ch4 !== null);
  const validN2o = rows.filter((r) => r.n2o !== null);
  const topCountries = [...validCh4]
    .sort((a, b) => (b.ch4 ?? 0) - (a.ch4 ?? 0))
    .slice(0, 10);

  const avg = (arr, key) => {
    const vals = arr.map((r) => r[key]).filter((v) => Number.isFinite(v));
    if (!vals.length) return null;
    return Number((vals.reduce((a, b) => a + b, 0) / vals.length).toFixed(2));
  };

  const coverageYear = rows.reduce((max, r) => (r.latestYear && r.latestYear > max ? r.latestYear : max), 0);

  return {
    topCountries,
    summary: {
      totalCountries: rows.length,
      coverageYear,
      avgCh4: avg(validCh4, 'ch4'),
      avgN2o: avg(validN2o, 'n2o'),
    },
  };
};

const loadEmissionsDataFromCsv = async () => {
  const response = await fetch(apiUrl('/data/CH4_N2O_Emissions.csv'));
  if (!response.ok) throw new Error('Failed to load emissions dataset');
  const text = await response.text();
  const rows = parseCsv(text).filter((r) => r.country && r.country !== '');
  return computeSummary(rows);
};

const loadEmissionsData = async () => {
  try {
    const response = await fetch(apiUrl('/api/emissions/summary'));
    if (!response.ok) throw new Error('API request failed');
    const data = await response.json();
    if (!data?.summary || !Array.isArray(data?.topCountries)) throw new Error('Invalid API response');
    return data;
  } catch (_error) {
    return loadEmissionsDataFromCsv();
  }
};

export { loadEmissionsData };
