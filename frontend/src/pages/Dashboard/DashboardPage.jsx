import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useDashboard } from '../../context/DashboardContext';
import { getDashboardData } from '../../services/api';
import DateFilter from './DateFilter';
import WidgetRenderer from '../../widgets/WidgetRenderer';

import { Responsive, WidthProvider } from 'react-grid-layout/legacy';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';

const ResponsiveGridLayout = WidthProvider(Responsive);

const DashboardPage = () => {
  const navigate = useNavigate();
  const { savedLayout, savedWidgets, dateFilter, setDateFilter } = useDashboard();
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const res = await getDashboardData(dateFilter);
        setData(res.data);
      } catch (err) {
        console.error('Failed to fetch dashboard data:', err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [dateFilter]);

  if (!savedLayout || savedLayout.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[80vh]">
        <div className="glass-card p-12 text-center max-w-md">
          <div className="w-20 h-20 mx-auto bg-blue-900/40 rounded-full flex items-center justify-center mb-6 border border-blue-500/30">
            <span className="text-4xl">📊</span>
          </div>
          <h2 className="text-2xl font-bold text-white mb-2">No Widgets Configured</h2>
          <p className="text-slate-400 mb-8">
            Your dashboard is currently empty. Build your custom view by adding widgets, charts, and tables.
          </p>
          <button 
            onClick={() => navigate('/dashboard-config')} 
            className="btn-primary w-full shadow-[0_0_20px_rgba(59,130,246,0.5)]"
          >
            Configure Dashboard
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-[1600px] mx-auto z-10 relative">
      <div className="rounded-2xl border border-slate-700/50 bg-slate-900/60 backdrop-blur-xl p-4 mb-6 shadow-2xl relative overflow-hidden">
        <div className="absolute -right-14 -top-14 w-52 h-52 rounded-full bg-gradient-to-br from-indigo-500/30 to-blue-500/10 blur-3xl"></div>
        <div className="relative z-10 flex flex-col md:flex-row md:items-center md:justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.2em] text-blue-300 font-semibold">Performance Dashboard</p>
            <h1 className="text-3xl md:text-4xl font-extrabold text-white mt-1">Analytics at a Glance</h1>
            <p className="mt-2 text-slate-300 max-w-xl">Track orders, revenue, and customer outcomes with stylish, interactive widgets backed by your backend data.</p>
          </div>
          <div className="flex gap-2">
            <span className="badge badge-completed">Live Data</span>
            <span className="badge badge-in-progress">Customizable Layout</span>
            <span className="badge badge-pending">Real-time Insights</span>
          </div>
        </div>
        <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
          <div className="glass-card p-3 bg-slate-800/70 border border-slate-600/70 flex items-center gap-3">
            <img className="w-14 h-14 rounded-xl object-cover" src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=160&q=80" alt="company analytics" />
            <div>
              <p className="text-slate-200 text-sm">Executive Summary</p>
              <p className="text-white font-semibold text-lg">+13.8% Growth</p>
            </div>
          </div>
          <div className="glass-card p-3 bg-slate-800/70 border border-slate-600/70 flex items-center gap-3">
            <img className="w-14 h-14 rounded-xl object-cover" src="https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&w=160&q=80" alt="dashboard team" />
            <div>
              <p className="text-slate-200 text-sm">Team pulse</p>
              <p className="text-white font-semibold text-lg">5 Active Dashboards</p>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-1">Overview</h2>
          <p className="text-slate-400">Your custom analytics and metrics</p>
        </div>
        <div className="flex items-center gap-4">
          <DateFilter value={dateFilter} onChange={setDateFilter} />
          <button 
            onClick={() => navigate('/dashboard-config')} 
            className="btn-secondary"
          >
            ⚙️ Edit Layout
          </button>
        </div>
      </div>

      {loading ? (
        <div className="flex justify-center py-20">
          <div className="spinner w-8 h-8 border-4"></div>
        </div>
      ) : (
        <ResponsiveGridLayout
          className="layout"
          layouts={{ lg: savedLayout, md: savedLayout, sm: savedLayout }}
          breakpoints={{ lg: 1200, md: 996, sm: 640 }}
          cols={{ lg: 12, md: 8, sm: 4 }}
          rowHeight={30}
          margin={[16, 16]}
          isDraggable={false}
          isResizable={false}
          measureBeforeMount
        >
          {savedLayout.map((item) => {
            const widgetDef = savedWidgets.find((w) => w.id === item.i);
            if (!widgetDef) return <div key={item.i} />;
            return (
              <div key={item.i} className="glass-card h-full w-full flex flex-col p-4 shadow-xl">
                <WidgetRenderer widget={widgetDef} data={data} mode="view" />
              </div>
            );
          })}
        </ResponsiveGridLayout>
      )}
    </div>
  );
};

export default DashboardPage;
