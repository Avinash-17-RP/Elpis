import { apiUrl } from './http';

const safeJson = async (response, fallback) => {
  if (!response.ok) return fallback;
  const data = await response.json();
  return data;
};

const loadAlerts = async (fallbackAlerts) => {
  try {
    const response = await fetch(apiUrl('/api/alerts'));
    const data = await safeJson(response, { data: fallbackAlerts });
    return Array.isArray(data.data) ? data.data : fallbackAlerts;
  } catch (_err) {
    return fallbackAlerts;
  }
};

const loadInsights = async (fallbackInsights) => {
  try {
    const response = await fetch(apiUrl('/api/insights'));
    const data = await safeJson(response, { data: fallbackInsights });
    return Array.isArray(data.data) ? data.data : fallbackInsights;
  } catch (_err) {
    return fallbackInsights;
  }
};

const loadComparison = async (fallbackComparison, left, right) => {
  try {
    const query = new URLSearchParams({ left, right }).toString();
    const response = await fetch(apiUrl(`/api/regions/compare?${query}`));
    const data = await safeJson(response, fallbackComparison);
    if (!data?.left || !data?.right) return fallbackComparison;
    return {
      left: {
        city: data.left.city,
        aqi: data.left.aqi,
        temp: data.left.temp,
        rainfall: data.left.rainfall,
      },
      right: {
        city: data.right.city,
        aqi: data.right.aqi,
        temp: data.right.temp,
        rainfall: data.right.rainfall,
      },
    };
  } catch (_err) {
    return fallbackComparison;
  }
};

export { loadAlerts, loadInsights, loadComparison };
