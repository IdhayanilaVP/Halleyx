import React from 'react';

export const WIDGET_TYPES = [
  { type: 'kpi', label: 'KPI Value Card', icon: '🔢', defaultW: 3, defaultH: 4, defaultTitle: 'New KPI' },
  { type: 'bar', label: 'Bar Chart', icon: '📊', defaultW: 6, defaultH: 8, defaultTitle: 'Bar Chart' },
  { type: 'line', label: 'Line Chart', icon: '📈', defaultW: 6, defaultH: 8, defaultTitle: 'Line Chart' },
  { type: 'pie', label: 'Pie Chart', icon: '🥧', defaultW: 4, defaultH: 8, defaultTitle: 'Pie Chart' },
  { type: 'area', label: 'Area Chart', icon: '🏔️', defaultW: 6, defaultH: 8, defaultTitle: 'Area Chart' },
  { type: 'scatter', label: 'Scatter Plot', icon: '🌌', defaultW: 6, defaultH: 8, defaultTitle: 'Scatter Plot' },
  { type: 'table', label: 'Data Table', icon: '📋', defaultW: 6, defaultH: 10, defaultTitle: 'Latest Data' },
];

const WidgetPalette = ({ onAdd, onSave, onCancel }) => {
  return (
    <div className="w-80 border-l border-slate-700 bg-slate-900/90 flex flex-col h-full right-0 top-0">
      <div className="p-4 border-b border-slate-700 bg-slate-800">
        <h3 className="font-bold text-white mb-1">Widget Components</h3>
        <p className="text-xs text-slate-400">Click to add to your dashboard grid.</p>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-3">
        {WIDGET_TYPES.map(w => (
          <button
            key={w.type}
            onClick={() => onAdd(w.type)}
            className="w-full flex items-center gap-3 p-3 glass-card hover:bg-slate-700/50 hover:border-blue-500/50 transition-all text-left group"
          >
            <span className="text-2xl group-hover:scale-110 transition-transform">{w.icon}</span>
            <div>
              <div className="font-semibold text-slate-200">{w.label}</div>
              <div className="text-xs text-slate-500">Add {w.type} widget</div>
            </div>
            <span className="ml-auto text-blue-500 opacity-0 group-hover:opacity-100 font-bold">+</span>
          </button>
        ))}
      </div>

      <div className="p-4 border-t border-slate-700 bg-slate-800 space-y-3 shadow-[0_-10px_20px_rgba(0,0,0,0.3)]">
        <button className="btn-primary w-full shadow-[0_0_15px_rgba(59,130,246,0.3)] text-lg py-3" onClick={onSave}>
          💾 Save Layout
        </button>
        <button className="btn-secondary w-full" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
};

export default WidgetPalette;
