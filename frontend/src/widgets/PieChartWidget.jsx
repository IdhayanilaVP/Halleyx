import React from 'react';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';

ChartJS.register(ArcElement, Tooltip, Legend);

const PieChartWidget = ({ config, data }) => {
  if (!data || data.length === 0) return <div className="text-slate-500 flex items-center justify-center h-full">No data available</div>;

  const colors = ['rgba(59, 130, 246, 0.8)', 'rgba(34, 197, 94, 0.8)', 'rgba(234, 179, 8, 0.8)', 'rgba(244, 63, 94, 0.8)', 'rgba(168, 85, 247, 0.8)'];

  const chartData = {
    labels: data.map((d) => d.label || d._id || 'Unknown'),
    datasets: [
      {
        data: data.map((d) => d.count ?? d.value ?? 0),
        backgroundColor: data.map((_, i) => colors[i % colors.length]),
        borderColor: '#0f172a',
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: config?.showLegend !== false,
        position: 'right',
        labels: { color: '#cbd5e1', padding: 20 },
      },
    },
  };

  return <Pie data={chartData} options={options} />;
};

export default PieChartWidget;
