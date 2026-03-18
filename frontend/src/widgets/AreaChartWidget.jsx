import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Filler,
  Tooltip,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip);

const AreaChartWidget = ({ config, data }) => {
  if (!data || data.length === 0) return <div className="text-slate-500 flex items-center justify-center h-full">No data available</div>;

  const chartData = {
    labels: data.map((d) => d.date || d.label || 'N/A'),
    datasets: [
      {
        label: config.title || 'Area Chart',
        data: data.map((d) => d.revenue ?? d.count ?? d.totalAmount ?? 0),
        fill: true,
        backgroundColor: (config.chartColor ? `${config.chartColor}33` : 'rgba(34, 197, 94, 0.2)'),
        borderColor: config.chartColor || 'rgba(34, 197, 94, 1)',
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: { legend: { display: false } },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { color: '#94a3b8', callback: value => '$' + value },
        grid: { color: 'rgba(51, 65, 85, 0.3)' }
      },
      x: {
        ticks: { color: '#94a3b8', maxTicksLimit: 7 },
        grid: { display: false }
      }
    }
  };

  return <Line data={chartData} options={options} />;
};

export default AreaChartWidget;
