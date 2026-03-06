const stats = [
  { label: 'Current AQI', value: 82, delta: -6, icon: '🌿', accent: 'from-emerald-400/70 to-cyan-400/60' },
  { label: 'Temperature', value: '28°C', delta: +1.2, icon: '🌡️', accent: 'from-amber-300/70 to-orange-500/60' },
  { label: 'Humidity', value: '62%', delta: -3.1, icon: '💧', accent: 'from-sky-300/70 to-blue-500/60' },
  { label: 'Rainfall', value: '14 mm', delta: +4.5, icon: '☔', accent: 'from-indigo-300/70 to-blue-500/60' },
  { label: 'Pollution Index', value: 41, delta: -2.8, icon: '🛰️', accent: 'from-fuchsia-300/70 to-purple-500/60' },
];

const trendSeries = {
  aqi: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    data: [110, 95, 88, 80, 76, 85, 82],
  },
  temperature: {
    labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
    data: [27, 28, 29, 30, 31, 29, 28],
  },
  rainfall: {
    labels: ['Week 1', 'Week 2', 'Week 3', 'Week 4'],
    data: [22, 18, 35, 14],
  },
  pollutionComposition: {
    labels: ['PM2.5', 'PM10', 'NO₂', 'O₃', 'SO₂'],
    data: [38, 26, 18, 12, 6],
  },
};

const mapPoints = {
  aqiMarkers: [
    { name: 'Downtown', coords: [37.7749, -122.4194], aqi: 92 },
    { name: 'Harbor', coords: [37.8044, -122.2712], aqi: 110 },
    { name: 'Tech Park', coords: [37.3382, -121.8863], aqi: 68 },
  ],
  hotspots: [
    { name: 'Industrial Zone', coords: [37.6879, -122.4702], intensity: 0.82 },
    { name: 'Freeway Cluster', coords: [37.6213, -122.379], intensity: 0.74 },
  ],
  regions: [
    { name: 'North Bay', coords: [37.9, -122.5], radius: 18000 },
    { name: 'Central', coords: [37.76, -122.4], radius: 14000 },
  ],
};

const alerts = [
  {
    title: 'High Pollution Alert',
    severity: 'high',
    message: 'PM2.5 levels expected to spike in Downtown between 3-6 PM.',
    action: 'Advise mask use and reduce outdoor exposure.',
  },
  {
    title: 'Heatwave Warning',
    severity: 'medium',
    message: 'Heat index exceeding 35°C tomorrow afternoon.',
    action: 'Enable cooling centers and hydration alerts.',
  },
  {
    title: 'Flood Risk Alert',
    severity: 'low',
    message: 'Localized flooding possible near Harbor after heavy rainfall.',
    action: 'Check drainage readiness; monitor low-lying areas.',
  },
];

const comparison = {
  left: { city: 'San Francisco', aqi: 82, temp: 28, rainfall: 14 },
  right: { city: 'Seattle', aqi: 64, temp: 22, rainfall: 38 },
};

const insights = [
  'PM2.5 has decreased 6% week-over-week, driven by lower traffic volumes.',
  'Temperature anomaly: +1.2°C vs seasonal baseline; expect energy demand uptick.',
  'Rainfall concentrated in Week 3 suggests runoff risk near industrial areas.',
  'AQI recovery time improved; spikes are resolving 20% faster than last month.',
];

export { stats, trendSeries, mapPoints, alerts, comparison, insights };
