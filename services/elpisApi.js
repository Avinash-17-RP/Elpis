const safeJson = async (response, fallback) => {
  if (!response.ok) return fallback;
  return response.json();
};

const fetchElpisDatasets = async () => {
  try {
    const response = await fetch('/api/elpis/datasets');
    const data = await safeJson(response, { datasets: [], count: 0 });
    return {
      datasets: Array.isArray(data.datasets) ? data.datasets : [],
      count: Number(data.count) || 0,
    };
  } catch (_error) {
    return { datasets: [], count: 0 };
  }
};

const fetchElpisDatasetPreview = async (dataset, limit = 12) => {
  if (!dataset) {
    return { dataset: '', columns: [], rows: [], rowCount: 0, limit };
  }

  try {
    const query = new URLSearchParams({ dataset, limit: String(limit) }).toString();
    const response = await fetch(`/api/elpis/dataset-preview?${query}`);
    return safeJson(response, { dataset, columns: [], rows: [], rowCount: 0, limit });
  } catch (_error) {
    return { dataset, columns: [], rows: [], rowCount: 0, limit };
  }
};

const fetchElpisClimate = async (scenario = 'current') => {
  try {
    const query = new URLSearchParams({ scenario }).toString();
    const response = await fetch(`/api/elpis/climate?${query}`);
    return safeJson(response, {
      scenario,
      predictions: {},
      averageIndex: 0,
      riskLevel: 'UNKNOWN',
      modelCount: 0,
    });
  } catch (_error) {
    return {
      scenario,
      predictions: {},
      averageIndex: 0,
      riskLevel: 'UNKNOWN',
      modelCount: 0,
    };
  }
};

const fetchElpisForest = async () => {
  try {
    const response = await fetch('/api/elpis/forest');
    return safeJson(response, {
      avgForest2030: 0,
      deforestationRatePerYear: 0,
      trend: [],
      topLosses: [],
    });
  } catch (_error) {
    return {
      avgForest2030: 0,
      deforestationRatePerYear: 0,
      trend: [],
      topLosses: [],
    };
  }
};

const fetchElpisCombined = async (scenario = 'current') => {
  try {
    const query = new URLSearchParams({ scenario }).toString();
    const response = await fetch(`/api/elpis/combined?${query}`);
    return safeJson(response, {
      timestamp: null,
      scenario,
      overallRisk: 'UNKNOWN',
      climate: null,
      forest: null,
    });
  } catch (_error) {
    return {
      timestamp: null,
      scenario,
      overallRisk: 'UNKNOWN',
      climate: null,
      forest: null,
    };
  }
};

const fetchElpisSimulation = async (scenario = 'current', steps = 12) => {
  try {
    const query = new URLSearchParams({ scenario, steps: String(steps) }).toString();
    const response = await fetch(`/api/elpis/simulation?${query}`);
    return safeJson(response, {
      scenario,
      steps,
      history: [],
    });
  } catch (_error) {
    return {
      scenario,
      steps,
      history: [],
    };
  }
};

export {
  fetchElpisDatasets,
  fetchElpisDatasetPreview,
  fetchElpisClimate,
  fetchElpisForest,
  fetchElpisCombined,
  fetchElpisSimulation,
};
