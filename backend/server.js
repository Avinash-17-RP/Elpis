import express from 'express';
import cors from 'cors';
import { getEmissionsSummary, getTopCountries } from './services/emissionsService.js';
import { getForestDashboardData } from './services/forestPythonService.js';
import { getElpisData } from './services/elpisService.js';
import { alerts, insights } from './data/content.js';
import { cityMetrics, defaultComparison } from './data/cityMetrics.js';

const app = express();
const port = Number(process.env.API_PORT || 8787);

app.use(cors());
app.use(express.json());

app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    service: 'environmental-intelligence-api',
    timestamp: new Date().toISOString(),
  });
});

app.get('/api/emissions/summary', async (_req, res) => {
  try {
    const result = await getEmissionsSummary();
    res.json(result);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load emissions summary', error: error.message });
  }
});

app.get('/api/emissions/top', async (req, res) => {
  try {
    const { limit, sortBy } = req.query;
    const result = await getTopCountries({ limit, sortBy });
    res.json({
      data: result,
      meta: {
        limit: Math.min(Math.max(Number(limit) || 10, 1), 25),
        sortBy: sortBy === 'n2o' ? 'n2o' : 'ch4',
      },
    });
  } catch (error) {
    res.status(500).json({ message: 'Failed to load top countries', error: error.message });
  }
});

app.get('/api/forest/dashboard', async (req, res) => {
  try {
    const forceRefresh = String(req.query.refresh || 'false').toLowerCase() === 'true';
    const payload = await getForestDashboardData({ forceRefresh });
    res.json(payload);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load forest dashboard data', error: error.message });
  }
});

app.get('/api/elpis/datasets', async (req, res) => {
  try {
    const forceRefresh = String(req.query.refresh || 'false').toLowerCase() === 'true';
    const payload = await getElpisData({ mode: 'datasets', forceRefresh });
    res.json(payload);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load Elpis datasets', error: error.message });
  }
});

app.get('/api/elpis/dataset-preview', async (req, res) => {
  try {
    const dataset = String(req.query.dataset || '');
    const limit = Math.min(Math.max(Number(req.query.limit) || 10, 1), 50);
    if (!dataset) {
      res.status(400).json({ message: 'Missing required query param: dataset' });
      return;
    }

    const forceRefresh = String(req.query.refresh || 'false').toLowerCase() === 'true';
    const payload = await getElpisData({ mode: 'dataset-preview', dataset, limit, forceRefresh });
    res.json(payload);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load Elpis dataset preview', error: error.message });
  }
});

app.get('/api/elpis/climate', async (req, res) => {
  try {
    const scenario = String(req.query.scenario || 'current');
    const forceRefresh = String(req.query.refresh || 'false').toLowerCase() === 'true';
    const payload = await getElpisData({ mode: 'climate', scenario, forceRefresh });
    res.json(payload);
  } catch (error) {
    res.status(500).json({ message: 'Failed to run Elpis climate prediction', error: error.message });
  }
});

app.get('/api/elpis/forest-countries', async (req, res) => {
  try {
    const forceRefresh = String(req.query.refresh || 'false').toLowerCase() === 'true';
    const payload = await getElpisData({ mode: 'forest-countries', forceRefresh });
    res.json(payload);
  } catch (error) {
    res.status(500).json({ message: 'Failed to load forest countries', error: error.message });
  }
});

app.get('/api/elpis/forest', async (req, res) => {
  try {
    const forceRefresh = String(req.query.refresh || 'false').toLowerCase() === 'true';
    const country = req.query.country || null;
    const payload = await getElpisData({ mode: 'forest', country, forceRefresh });
    res.json(payload);
  } catch (error) {
    res.status(500).json({ message: 'Failed to run Elpis forest prediction', error: error.message });
  }
});

app.get('/api/elpis/combined', async (req, res) => {
  try {
    const scenario = String(req.query.scenario || 'current');
    const forceRefresh = String(req.query.refresh || 'false').toLowerCase() === 'true';
    const payload = await getElpisData({ mode: 'combined', scenario, forceRefresh });
    res.json(payload);
  } catch (error) {
    res.status(500).json({ message: 'Failed to run Elpis combined intelligence', error: error.message });
  }
});

app.get('/api/elpis/solutions', async (req, res) => {
  try {
    const scenario = String(req.query.scenario || 'current');
    const forceRefresh = String(req.query.refresh || 'false').toLowerCase() === 'true';
    const payload = await getElpisData({ mode: 'solutions', scenario, forceRefresh });
    res.json(payload);
  } catch (error) {
    res.status(500).json({ message: 'Failed to generate AI solutions', error: error.message });
  }
});

app.get('/api/elpis/simulate', async (req, res) => {
  try {
    const scenario = String(req.query.scenario || 'current');
    const steps = Math.min(Math.max(Number(req.query.steps) || 20, 1), 100);
    const forceRefresh = String(req.query.refresh || 'false').toLowerCase() === 'true';
    const payload = await getElpisData({ mode: 'simulate', scenario, steps, forceRefresh });
    res.json(payload);
  } catch (error) {
    res.status(500).json({ message: 'Failed to run Elpis simulation', error: error.message });
  }
});

app.get('/api/alerts', (_req, res) => {
  res.json({ data: alerts });
});

app.get('/api/insights', (_req, res) => {
  res.json({ data: insights });
});

app.get('/api/regions/cities', (_req, res) => {
  res.json({ data: Object.keys(cityMetrics) });
});

app.get('/api/regions/compare', (req, res) => {
  const leftCity = String(req.query.left || defaultComparison.left.city);
  const rightCity = String(req.query.right || defaultComparison.right.city);

  const left = cityMetrics[leftCity];
  const right = cityMetrics[rightCity];

  if (!left || !right) {
    res.status(404).json({
      message: 'One or both cities were not found',
      availableCities: Object.keys(cityMetrics),
    });
    return;
  }

  res.json({
    left: { city: leftCity, ...left },
    right: { city: rightCity, ...right },
    delta: {
      aqi: Number((left.aqi - right.aqi).toFixed(2)),
      temp: Number((left.temp - right.temp).toFixed(2)),
      rainfall: Number((left.rainfall - right.rainfall).toFixed(2)),
    },
  });
});

app.use('/api', (_req, res) => {
  res.status(404).json({ message: 'Endpoint not found' });
});

app.listen(port, () => {
  console.log(`Environmental Intelligence API running on http://localhost:${port}`);
});
