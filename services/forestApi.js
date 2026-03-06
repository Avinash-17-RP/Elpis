import { apiUrl } from './http';

const emptyForestPayload = {
  years: [1990, 2000, 2010, 2015, 2020],
  data: [],
  meta: {
    countries: 0,
    totalForest1990: 0,
    totalForest2020: 0,
    netGlobal: 0,
    source: 'Unavailable',
  },
};

const loadForestDashboardData = async () => {
  const response = await fetch(apiUrl('/api/forest/dashboard'));
  if (!response.ok) {
    throw new Error('Failed to load forest dashboard data from backend');
  }

  const payload = await response.json();
  if (!Array.isArray(payload?.data) || !Array.isArray(payload?.years)) {
    throw new Error('Invalid forest dashboard payload');
  }

  return payload;
};

export { loadForestDashboardData, emptyForestPayload };
