import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const csvPath = path.resolve(__dirname, '../../public/data/CH4_N2O_Emissions.csv');

let cachedRows = null;

const cleanNumber = (value) => {
  if (value === undefined || value === null) return null;
  const normalized = String(value).replace(/[…]/g, '...').trim();
  if (normalized === '' || normalized === '...' || normalized === '…') return null;
  const parsed = Number.parseFloat(normalized);
  return Number.isFinite(parsed) ? parsed : null;
};

const parseRows = (csvText) => {
  const lines = csvText
    .split(/\r?\n/)
    .map((line) => line.trimEnd())
    .filter((line) => line.length > 0);

  if (lines.length <= 1) return [];

  return lines.slice(1).map((line) => {
    const cells = line.split(',');
    if (cells.length >= 9 && cells[cells.length - 1] === '') cells.pop();

    const country = cells[0]?.trim();
    const latestYear = Number.parseInt(cells[1], 10);

    return {
      country: country || null,
      latestYear: Number.isFinite(latestYear) ? latestYear : null,
      ch4: cleanNumber(cells[2]),
      ch4PerCapita: cleanNumber(cells[3]),
      ch4Change: cleanNumber(cells[4]),
      n2o: cleanNumber(cells[5]),
      n2oPerCapita: cleanNumber(cells[6]),
      n2oChange: cleanNumber(cells[7]),
    };
  });
};

const getRows = async () => {
  if (cachedRows) return cachedRows;
  const csv = await readFile(csvPath, 'utf-8');
  cachedRows = parseRows(csv).filter((row) => row.country);
  return cachedRows;
};

const avg = (rows, key) => {
  const values = rows.map((row) => row[key]).filter((v) => Number.isFinite(v));
  if (!values.length) return null;
  return Number((values.reduce((sum, v) => sum + v, 0) / values.length).toFixed(2));
};

const getEmissionsSummary = async () => {
  const rows = await getRows();
  const validCh4 = rows.filter((row) => row.ch4 !== null);
  const validN2o = rows.filter((row) => row.n2o !== null);

  const topCountries = [...rows]
    .filter((row) => row.ch4 !== null || row.n2o !== null)
    .sort((a, b) => (b.ch4 ?? 0) - (a.ch4 ?? 0))
    .slice(0, 10);

  const coverageYear = rows.reduce((maxYear, row) => {
    if (!row.latestYear) return maxYear;
    return row.latestYear > maxYear ? row.latestYear : maxYear;
  }, 0);

  return {
    summary: {
      totalCountries: rows.length,
      coverageYear,
      avgCh4: avg(validCh4, 'ch4'),
      avgN2o: avg(validN2o, 'n2o'),
    },
    topCountries,
  };
};

const getTopCountries = async ({ limit = 10, sortBy = 'ch4' } = {}) => {
  const rows = await getRows();
  const safeLimit = Math.min(Math.max(Number(limit) || 10, 1), 25);
  const key = sortBy === 'n2o' ? 'n2o' : 'ch4';

  return rows
    .filter((row) => row[key] !== null)
    .sort((a, b) => (b[key] ?? 0) - (a[key] ?? 0))
    .slice(0, safeLimit);
};

export { getEmissionsSummary, getTopCountries };
