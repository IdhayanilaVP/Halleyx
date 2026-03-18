import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const BarChartWidget = ({ config, data }) => {
  if (!data || data.length === 0) return <div className="text-slate-500 flex items-center justify-center h-full">No data available</div>;

  const labels = data.map((d) => d.label || d.date || d.product || 'N/A');
  const values = data.map((d) => d.count ?? d.revenue ?? d.totalAmount ?? 0);
  const chartData = {
    labels,
    datasets: [
      {
        label: config.title || 'Bar Chart',
        data: values,
        backgroundColor: config.chartColor || 'rgba(59, 130, 246, 0.8)',
        borderColor: config.chartColor || 'rgba(59, 130, 246, 1)',
        borderWidth: 1,
        borderRadius: 4,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
    },
    scales: {
      y: {
        beginAtZero: true,
        ticks: { color: '#94a3b8' },
        grid: { color: 'rgba(51, 65, 85, 0.3)' }
      },
      x: {
        ticks: { color: '#94a3b8' },
        grid: { display: false }
      }
    }
  };

  return <Bar data={chartData} options={options} />;
};

export default BarChartWidget;
