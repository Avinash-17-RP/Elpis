const cityMetrics = {
  'San Francisco': { aqi: 82, temp: 28, rainfall: 14, humidity: 62, pollutionIndex: 41 },
  Seattle: { aqi: 64, temp: 22, rainfall: 38, humidity: 71, pollutionIndex: 34 },
  Delhi: { aqi: 176, temp: 33, rainfall: 6, humidity: 46, pollutionIndex: 88 },
  Mumbai: { aqi: 128, temp: 31, rainfall: 22, humidity: 74, pollutionIndex: 67 },
  London: { aqi: 58, temp: 19, rainfall: 26, humidity: 68, pollutionIndex: 29 },
  Singapore: { aqi: 74, temp: 30, rainfall: 42, humidity: 79, pollutionIndex: 46 },
  Tokyo: { aqi: 66, temp: 24, rainfall: 18, humidity: 64, pollutionIndex: 33 },
  Sydney: { aqi: 51, temp: 23, rainfall: 20, humidity: 60, pollutionIndex: 27 },
};

const defaultComparison = {
  left: { city: 'San Francisco', ...cityMetrics['San Francisco'] },
  right: { city: 'Seattle', ...cityMetrics.Seattle },
};

export { cityMetrics, defaultComparison };
