import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const PollutionPieChart = ({ series }) => {
  const data = {
    labels: series.labels,
    datasets: [
      {
        label: '% of pollutants',
        data: series.data,
        backgroundColor: ['#22d3ee', '#34d399', '#fbbf24', '#818cf8', '#fb7185'],
        borderWidth: 1,
        borderColor: '#0f172a',
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'bottom',
        labels: { color: '#e2e8f0', usePointStyle: true, padding: 16, font: { size: 11 } },
      },
      tooltip: {
        backgroundColor: '#0f172a',
        borderColor: '#22d3ee',
        borderWidth: 1,
        padding: 10,
      },
    },
  };

  return <Pie data={data} options={options} className="max-h-72" />;
};

export default PollutionPieChart;
