import React from 'react';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Tooltip, Legend);

const EmissionsBarChart = ({ data }) => {
  const labels = data.map((d) => d.country);
  const chartData = {
    labels,
    datasets: [
      {
        label: 'CH4 emissions',
        data: data.map((d) => d.ch4),
        backgroundColor: 'rgba(52, 211, 153, 0.65)',
        borderColor: '#34d399',
        borderWidth: 1,
        borderRadius: 10,
      },
      {
        label: 'N2O emissions',
        data: data.map((d) => d.n2o),
        backgroundColor: 'rgba(56, 189, 248, 0.65)',
        borderColor: '#38bdf8',
        borderWidth: 1,
        borderRadius: 10,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: { color: '#e2e8f0', padding: 12, usePointStyle: true, font: { size: 11 } },
      },
      tooltip: {
        backgroundColor: '#0f172a',
        borderColor: '#22d3ee',
        borderWidth: 1,
        padding: 10,
      },
    },
    scales: {
      x: {
        ticks: { color: '#cbd5f5', font: { size: 10 } },
        grid: { display: false },
      },
      y: {
        ticks: { color: '#cbd5f5', font: { size: 11 } },
        grid: { color: 'rgba(255,255,255,0.05)' },
      },
    },
  };

  return <Bar data={chartData} options={options} className="max-h-[22rem]" />;
};

export default EmissionsBarChart;
