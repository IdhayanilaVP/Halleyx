import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Responsive, WidthProvider } from 'react-grid-layout/legacy';
import 'react-grid-layout/css/styles.css';
import 'react-resizable/css/styles.css';
import { useDashboard } from '../../context/DashboardContext';
import { getDashboardData } from '../../services/api';

import WidgetPalette, { WIDGET_TYPES } from './WidgetPalette';
import SettingsPanel from './SettingsPanel';
import WidgetRenderer from '../../widgets/WidgetRenderer';

const ResponsiveGridLayout = WidthProvider(Responsive);

const widgetDefaults = {
  kpi: {
    defaultTitle: 'Untitled KPI',
    defaultW: 3,
    defaultH: 2,
    metric: 'totalOrders',
    aggregation: 'Sum',
    dataFormat: 'Number',
    decimalPrecision: 0,
  },
  bar: { defaultTitle: 'Bar Chart', defaultW: 5, defaultH: 5, xAxis: 'Product', yAxis: 'Total Amount', chartColor: '#3b82f6', showDataLabels: false },
  line: { defaultTitle: 'Line Chart', defaultW: 5, defaultH: 5, xAxis: 'Created By', yAxis: 'Total Amount', chartColor: '#8b5cf6', showDataLabels: false },
  area: { defaultTitle: 'Area Chart', defaultW: 5, defaultH: 5, xAxis: 'Created By', yAxis: 'Total Amount', chartColor: '#22c55e', showDataLabels: false },
  scatter: { defaultTitle: 'Scatter Plot', defaultW: 5, defaultH: 5, xAxis: 'Unit Price', yAxis: 'Quantity', chartColor: '#ec4899', showDataLabels: false },
  pie: { defaultTitle: 'Pie Chart', defaultW: 4, defaultH: 4, showLegend: true },
  table: { defaultTitle: 'Data Table', defaultW: 4, defaultH: 4, tableColumns: ['Customer ID', 'Customer Name', 'Email ID', 'Product', 'Total Amount'], sortBy: 'Order Date', pageSize: 5, applyFilter: false, fontSize: 14, headerBackground: '#54bd95' },
};

const DashboardConfigPage = () => {
  const navigate = useNavigate();
  const { savedLayout, savedWidgets, saveConfiguration } = useDashboard();
  const [layout, setLayout] = useState([]);
  const [widgets, setWidgets] = useState([]);
  const [dashboardData, setDashboardData] = useState(null);
  const [editingWidget, setEditingWidget] = useState(null);

  useEffect(() => {
    if (savedLayout && savedWidgets) {
      setLayout(savedLayout);
      setWidgets(savedWidgets);
    }
    getDashboardData('all').then((res) => setDashboardData(res.data)).catch(console.error);
  }, [savedLayout, savedWidgets]);

  const createWidget = (type) => {
    const id = `widget_${Date.now()}`;
    const def = widgetDefaults[type] || { defaultTitle: 'Untitled', defaultW: 4, defaultH: 4 };
    return {
      id,
      type,
      title: def.defaultTitle,
      description: '',
      width: def.defaultW,
      height: def.defaultH,
      ...def,
    };
  };

  const handleAddWidget = (widgetType) => {
    const newWidget = createWidget(widgetType);
    const newItem = {
      i: newWidget.id,
      x: (layout.length * 2) % 12,
      y: Infinity,
      w: newWidget.width || widgetDefaults[widgetType]?.defaultW || 4,
      h: newWidget.height || widgetDefaults[widgetType]?.defaultH || 4,
      minW: 1,
      minH: 1,
    };
    setWidgets((prev) => [...prev, newWidget]);
    setLayout((prev) => [...prev, newItem]);
  };

  const handleDeleteWidget = (id) => {
    if (!window.confirm('Remove this widget?')) return;
    setLayout((prev) => prev.filter((item) => item.i !== id));
    setWidgets((prev) => prev.filter((w) => w.id !== id));
    if (editingWidget?.id === id) setEditingWidget(null);
  };

  const updateWidgetConfig = (id, updates) => {
    setWidgets((prev) => prev.map((w) => (w.id === id ? { ...w, ...updates } : w)));
    setLayout((prev) => prev.map((item) => {
      if (item.i !== id) return item;
      const next = { ...item };
      if (typeof updates.width === 'number' && updates.width >= 1) next.w = updates.width;
      if (typeof updates.height === 'number' && updates.height >= 1) next.h = updates.height;
      return next;
    }));
  };

  const handleSaveConfig = () => {
    const normalizedLayout = layout.map((item) => ({ ...item, w: Math.max(1, Number(item.w)), h: Math.max(1, Number(item.h)), x: Number(item.x), y: Number(item.y) }));
    saveConfiguration(normalizedLayout, widgets);
    navigate('/');
  };

  const breakpoints = { lg: 1200, md: 996, sm: 640 };
  const cols = { lg: 12, md: 8, sm: 4 };

  return (
    <div className="flex relative h-[calc(100vh-64px)] overflow-hidden">
      <div className="flex-1 overflow-y-auto bg-[#0b1120] p-3 lg:p-6">
        <div className="rounded-2xl border border-blue-500/20 bg-gradient-to-b from-slate-800/80 to-slate-900/70 p-3 mb-4 shadow-2xl">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-cyan-300 font-semibold">Editor</p>
              <h2 className="text-2xl md:text-3xl font-bold text-white">Build your ideal dashboard layout</h2>
              <p className="text-slate-300 text-sm mt-1">Add charts, KPI cards, and tables; then drag and drop for a polished executive view.</p>
            </div>
            <div className="flex flex-wrap gap-2">
              <span className="badge badge-completed">Custom Widgets</span>
              <span className="badge badge-in-progress">Drag & Resize</span>
              <span className="badge badge-pending">Save Templates</span>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-between gap-3 items-center mb-4">
          <div>
            <h3 className="text-lg font-bold text-white">Dashboard Configuration</h3>
            <p className="text-slate-400 text-sm">Drag widgets to reposition; open settings to configure each widget.</p>
          </div>
          <div className="flex gap-2">
            <button className="btn-secondary" onClick={() => navigate('/')}>Back</button>
            <button className="btn-primary" onClick={handleSaveConfig}>Save & Preview</button>
          </div>
        </div>

        <div className="min-h-[620px] border border-slate-700/50 rounded-xl bg-slate-900/40 p-3">
          <ResponsiveGridLayout
            className="layout"
            layouts={{ lg: layout, md: layout, sm: layout }}
            breakpoints={breakpoints}
            cols={cols}
            rowHeight={30}
            margin={[16, 16]}
            onLayoutChange={(layouts, allLayouts) => {
              const lgLayout = layouts.lg || layouts;
              setLayout(lgLayout);
            }}
            draggableHandle=".drag-handle"
          >
            {layout.map((item) => {
              const widgetItem = widgets.find((w) => w.id === item.i);
              if (!widgetItem) return <div key={item.i} />;
              return (
                <div key={item.i} className="glass-card group border border-slate-600/80 hover:border-blue-400/80 relative overflow-hidden rounded-lg">
                  <div className="absolute top-2 right-2 z-20 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                    <button className="btn-icon" onClick={() => setEditingWidget(widgetItem)} title="Settings">⚙️</button>
                    <button className="btn-icon" onClick={() => handleDeleteWidget(widgetItem.id)} title="Delete">🗑️</button>
                  </div>

                  <div className="drag-handle h-8 bg-slate-800/50 border-b border-slate-700/60 cursor-move flex items-center px-2 text-xs text-slate-200">☰ {widgetItem.title}</div>
                  <div className="p-2 h-[calc(100%-2rem)]">
                    <WidgetRenderer widget={widgetItem} data={dashboardData} mode="edit" />
                  </div>
                </div>
              );
            })}
          </ResponsiveGridLayout>
        </div>
      </div>

      <WidgetPalette onAdd={handleAddWidget} onSave={handleSaveConfig} onCancel={() => navigate('/')} />

      {editingWidget && (
        <SettingsPanel widget={editingWidget} onClose={() => setEditingWidget(null)} onUpdate={updateWidgetConfig} />
      )}
    </div>
  );
};

export default DashboardConfigPage;
