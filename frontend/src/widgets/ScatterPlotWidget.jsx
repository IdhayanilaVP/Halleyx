import React from 'react';
import { Scatter } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  LinearScale,
  PointElement,
  Tooltip,
} from 'chart.js';

ChartJS.register(LinearScale, PointElement, Tooltip);

const ScatterPlotWidget = ({ config, data }) => {
  if (!data || data.length === 0) return <div className="text-slate-500 flex items-center justify-center h-full">No data available</div>;

  const chartData = {
    datasets: [
      {
        label: config.title || 'Scatter Plot',
        data: data.map((d) => ({ x: d[config.xAxis?.toLowerCase().replace(/\s/g, '')] ?? d.unitPrice ?? 0, y: d[config.yAxis?.toLowerCase().replace(/\s/g, '')] ?? d.quantity ?? 0, raw: d })),
        backgroundColor: config.chartColor || 'rgba(236, 72, 153, 0.6)',
        borderColor: config.chartColor || 'rgba(236, 72, 153, 1)',
        pointRadius: 6,
        pointHoverRadius: 8,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: {
        callbacks: {
          label: (ctx) => {
            const raw = ctx.raw.raw;
            return `${raw.product}: $${raw.unitPrice} × ${raw.quantity}`;
          }
        }
      }
    },
    scales: {
      y: {
        title: { display: true, text: 'Quantity', color: '#cbd5e1' },
        ticks: { color: '#94a3b8', stepSize: 1 },
        grid: { color: 'rgba(51, 65, 85, 0.3)' }
      },
      x: {
        title: { display: true, text: 'Unit Price ($)', color: '#cbd5e1' },
        ticks: { color: '#94a3b8' },
        grid: { color: 'rgba(51, 65, 85, 0.3)' }
      }
    }
  };

  return <Scatter data={chartData} options={options} />;
};

export default ScatterPlotWidget;
