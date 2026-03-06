import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const RainfallBarChart = ({ series }) => {
  const data = {
    labels: series.labels,
    datasets: [
      {
        label: 'Rainfall (mm)',
        data: series.data,
        backgroundColor: ['#22d3ee', '#34d399', '#4f46e5', '#0ea5e9'],
        borderRadius: 10,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false },
      tooltip: {
        backgroundColor: '#0f172a',
        borderColor: '#38bdf8',
        borderWidth: 1,
        padding: 10,
      },
    },
    scales: {
      x: {
        ticks: { color: '#cbd5f5', font: { size: 11 } },
        grid: { display: false },
      },
      y: {
        ticks: { color: '#cbd5f5', font: { size: 11 } },
        grid: { color: 'rgba(255,255,255,0.04)' },
      },
    },
  };

  return <Bar data={data} options={options} className="max-h-72" />;
};

export default RainfallBarChart;
