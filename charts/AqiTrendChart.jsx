import React from 'react';
import { Line } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend, Filler);

const AqiTrendChart = ({ series }) => {
  const data = {
    labels: series.labels,
    datasets: [
      {
        label: 'AQI',
        data: series.data,
        fill: true,
        backgroundColor: 'rgba(34, 211, 238, 0.15)',
        borderColor: '#22d3ee',
        borderWidth: 2,
        pointRadius: 3.5,
        pointBackgroundColor: '#34d399',
        tension: 0.4,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#0f172a',
        borderColor: '#22d3ee',
        borderWidth: 1,
        padding: 10,
      },
    },
    scales: {
      x: {
        ticks: { color: '#cbd5f5', font: { size: 11 } },
        grid: { color: 'rgba(255,255,255,0.05)' },
      },
      y: {
        ticks: { color: '#cbd5f5', font: { size: 11 } },
        grid: { color: 'rgba(255,255,255,0.05)' },
      },
    },
  };

  return <Line data={data} options={options} className="max-h-72" />;
};

export default AqiTrendChart;
