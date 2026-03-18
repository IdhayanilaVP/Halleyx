import React from 'react';
import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip);

const LineChartWidget = ({ config, data }) => {
  if (!data || data.length === 0) return <div className="text-slate-500 flex items-center justify-center h-full">No data available</div>;

  const chartData = {
    labels: data.map((d) => d.date || d.label || d.product || 'N/A'),
    datasets: [
      {
        label: config.title || 'Line Chart',
        data: data.map((d) => d.count ?? d.revenue ?? d.totalAmount ?? d.quantity ?? 0),
        borderColor: config.chartColor || 'rgba(139, 92, 246, 1)',
        backgroundColor: (config.chartColor ? `${config.chartColor}33` : 'rgba(139, 92, 246, 0.25)'),
        tension: 0.4,
        borderWidth: 2,
        pointRadius: 3,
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
        ticks: { color: '#94a3b8', stepSize: 1 },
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

export default LineChartWidget;
