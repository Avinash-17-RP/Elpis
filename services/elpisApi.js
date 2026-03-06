import { apiUrl } from './http';

const fetchJson = async (path) => {
  const response = await fetch(apiUrl(path));
  if (!response.ok) {
    let message = `Request failed: ${response.status}`;
    try {
      const payload = await response.json();
      if (payload?.message) message = payload.message;
      if (payload?.error) message = `${message} (${payload.error})`;
    } catch {
      // Keep default message.
    }
    throw new Error(message);
  }
  return response.json();
};

const getElpisDatasets = (refresh = false) =>
  fetchJson(`/api/elpis/datasets?refresh=${refresh ? 'true' : 'false'}`);

const getElpisDatasetPreview = (dataset, limit = 10, refresh = false) => {
  const query = new URLSearchParams({
    dataset,
    limit: String(limit),
    refresh: refresh ? 'true' : 'false',
  }).toString();
  return fetchJson(`/api/elpis/dataset-preview?${query}`);
};

const getElpisClimate = (scenario = 'current', refresh = false) =>
  fetchJson(`/api/elpis/climate?scenario=${scenario}&refresh=${refresh ? 'true' : 'false'}`);

const getElpisForest = (country = '', refresh = false) => {
  const params = new URLSearchParams({ refresh: refresh ? 'true' : 'false' });
  if (country) params.set('country', country);
  return fetchJson(`/api/elpis/forest?${params.toString()}`);
};

const getElpisForestCountries = (refresh = false) =>
  fetchJson(`/api/elpis/forest-countries?refresh=${refresh ? 'true' : 'false'}`);

const getElpisCombined = (scenario = 'current', refresh = false) =>
  fetchJson(`/api/elpis/combined?scenario=${scenario}&refresh=${refresh ? 'true' : 'false'}`);

const getElpisSimulation = (scenario = 'current', steps = 20, refresh = false) =>
  fetchJson(`/api/elpis/simulate?scenario=${scenario}&steps=${steps}&refresh=${refresh ? 'true' : 'false'}`);

const getElpisSolutions = (scenario = 'current', refresh = false) =>
  fetchJson(`/api/elpis/solutions?scenario=${scenario}&refresh=${refresh ? 'true' : 'false'}`);

export {
  getElpisDatasets,
  getElpisDatasetPreview,
  getElpisClimate,
  getElpisForest,
  getElpisForestCountries,
  getElpisCombined,
  getElpisSimulation,
  getElpisSolutions,
};
