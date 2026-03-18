import React, { useEffect, useState } from 'react';

const KPI_METRICS = [
  { label: 'Customer ID', value: 'totalOrders' },
  { label: 'Customer Name', value: 'totalOrders' },
  { label: 'Email ID', value: 'totalOrders' },
  { label: 'Address', value: 'totalOrders' },
  { label: 'Order ID', value: 'totalOrders' },
  { label: 'Product', value: 'totalOrders' },
  { label: 'Created by', value: 'totalOrders' },
  { label: 'Status', value: 'totalOrders' },
  { label: 'Total Amount', value: 'totalRevenue' },
  { label: 'Unit Price', value: 'totalRevenue' },
  { label: 'Quantity', value: 'totalRevenue' },
];

const CHART_FIELDS = ['Product', 'Quantity', 'Unit Price', 'Total Amount', 'Status', 'Created By', 'Duration'];

const TABLE_COLUMNS = [
  'Customer ID', 'Customer Name', 'Email ID', 'Phone Number', 'Address',
  'Order ID', 'Product', 'Quantity', 'Unit Price', 'Total Amount', 'Status', 'Created By',
];

const SettingsPanel = ({ widget, onClose, onUpdate }) => {
  const [formData, setFormData] = useState({ ...widget });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    setFormData({ ...widget });
  }, [widget]);

  const handleChange = (name, value) => {
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validate = () => {
    const next = {};
    if (!formData.title || !formData.title.trim()) next.title = 'Widget Title is required';
    if (widget.type === 'kpi') {
      if (!formData.metric) next.metric = 'Select metric';
      if (!formData.aggregation) next.aggregation = 'Select aggregation';
      if (formData.aggregation === 'Average' && ['Status', 'Product', 'Created by', 'Address'].includes(formData.metric)) {
        next.aggregation = 'Average requires numeric metric';
      }
      if (formData.decimalPrecision < 0) next.decimalPrecision = 'Must be >= 0';
    }
    if (widget.type === 'table') {
      if (!formData.tableColumns || formData.tableColumns.length === 0) next.tableColumns = 'Choose at least one column';
      if (formData.fontSize < 12 || formData.fontSize > 18) next.fontSize = '12 - 18 allowed';
    }
    if (formData.width < 1) next.width = 'Must be >= 1';
    if (formData.height < 1) next.height = 'Must be >= 1';
    setErrors(next);
    return Object.keys(next).length === 0;
  };

  const handleSave = () => {
    if (!validate()) return;
    onUpdate(widget.id, formData);
    onClose();
  };

  const renderWidgetTypeFields = () => {
    if (widget.type === 'kpi') {
      return (
        <>
          <div className="space-y-2">
            <label className="form-label">Select Metric</label>
            <select className="form-input" value={formData.metric || ''} onChange={(e) => handleChange('metric', e.target.value)}>
              <option value="">Select metric</option>
              {KPI_METRICS.map((m) => <option key={m.label} value={m.value}>{m.label}</option>)}
            </select>
            {errors.metric && <p className="text-rose-400 text-xs">{errors.metric}</p>}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="form-label">Aggregation</label>
              <select className="form-input" value={formData.aggregation || 'Sum'} onChange={(e) => handleChange('aggregation', e.target.value)}>
                <option>Sum</option>
                <option>Average</option>
                <option>Count</option>
              </select>
              {errors.aggregation && <p className="text-rose-400 text-xs">{errors.aggregation}</p>}
            </div>
            <div>
              <label className="form-label">Data Format</label>
              <select className="form-input" value={formData.dataFormat || 'Number'} onChange={(e) => handleChange('dataFormat', e.target.value)}>
                <option>Number</option>
                <option>Currency</option>
              </select>
            </div>
          </div>
          <div>
            <label className="form-label">Decimal Precision</label>
            <input type="number" min={0} className="form-input" value={formData.decimalPrecision || 0} onChange={(e) => handleChange('decimalPrecision', Number(e.target.value))} />
            {errors.decimalPrecision && <p className="text-rose-400 text-xs">{errors.decimalPrecision}</p>}
          </div>
        </>
      );
    }

    if (['bar', 'line', 'area', 'scatter'].includes(widget.type)) {
      return (
        <>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="form-label">X-Axis Data</label>
              <select className="form-input" value={formData.xAxis || 'Product'} onChange={(e) => handleChange('xAxis', e.target.value)}>
                {CHART_FIELDS.map((f) => <option key={`x-${f}`} value={f}>{f}</option>)}
              </select>
            </div>
            <div>
              <label className="form-label">Y-Axis Data</label>
              <select className="form-input" value={formData.yAxis || 'Total Amount'} onChange={(e) => handleChange('yAxis', e.target.value)}>
                {CHART_FIELDS.map((f) => <option key={`y-${f}`} value={f}>{f}</option>)}
              </select>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="form-label">Chart Color</label>
              <input type="color" className="w-full h-10 rounded border" value={formData.chartColor || '#22c55e'} onChange={(e) => handleChange('chartColor', e.target.value)} />
            </div>
            <div className="flex items-end gap-2">
              <input id="dataLabels" type="checkbox" checked={formData.showDataLabels || false} onChange={(e) => handleChange('showDataLabels', e.target.checked)} />
              <label htmlFor="dataLabels" className="text-sm text-slate-200">Show Data Labels</label>
            </div>
          </div>
        </>
      );
    }

    if (widget.type === 'pie') {
      return (
        <>
          <div>
            <label className="form-label">Choose Chart Data</label>
            <select className="form-input" value={formData.chartData || 'Product'} onChange={(e) => handleChange('chartData', e.target.value)}>
              {['Product', 'Quantity', 'Unit Price', 'Total Amount', 'Status', 'Created By'].map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>
          <div className="flex items-center gap-2">
            <input id="showLegend" type="checkbox" checked={formData.showLegend ?? true} onChange={(e) => handleChange('showLegend', e.target.checked)} />
            <label htmlFor="showLegend" className="text-sm text-slate-200">Show Legend</label>
          </div>
        </>
      );
    }

    if (widget.type === 'table') {
      return (
        <>
          <div>
            <label className="form-label">Choose Columns</label>
            <div className="grid grid-cols-2 gap-2 max-h-32 overflow-y-auto border border-slate-700 rounded p-2 bg-slate-900/40">
              {TABLE_COLUMNS.map((col) => (
                <label key={col} className="text-sm text-slate-200 flex items-center gap-2">
                  <input type="checkbox" checked={(formData.tableColumns || []).includes(col)} onChange={(e) => {
                    const selected = new Set(formData.tableColumns || []);
                    if (e.target.checked) selected.add(col); else selected.delete(col);
                    handleChange('tableColumns', [...selected]);
                  }} /> {col}
                </label>
              ))}
            </div>
            {errors.tableColumns && <p className="text-rose-400 text-xs">{errors.tableColumns}</p>}
          </div>
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="form-label">Sort By</label>
              <select className="form-input" value={formData.sortBy || 'Order Date'} onChange={(e) => handleChange('sortBy', e.target.value)}>
                <option value="Ascending">Ascending</option>
                <option value="Descending">Descending</option>
                <option value="Order Date">Order Date</option>
              </select>
            </div>
            <div>
              <label className="form-label">Pagination</label>
              <select className="form-input" value={formData.pageSize || 5} onChange={(e) => handleChange('pageSize', Number(e.target.value))}>
                <option value={5}>5</option>
                <option value={10}>10</option>
                <option value={15}>15</option>
              </select>
            </div>
          </div>
          <div className="flex items-center gap-2">
            <input id="applyFilter" type="checkbox" checked={formData.applyFilter || false} onChange={(e) => handleChange('applyFilter', e.target.checked)} />
            <label className="text-sm text-slate-200" htmlFor="applyFilter">Apply Filter</label>
          </div>
          {formData.applyFilter && (
            <div className="mt-2">
              <label className="form-label">Filterable Columns</label>
              <input className="form-input" value={(formData.filterColumns || []).join(', ')} onChange={(e) => handleChange('filterColumns', e.target.value.split(',').map((x) => x.trim()).filter(Boolean))} placeholder="Enter columns separated by comma" />
            </div>
          )}
          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="form-label">Font Size</label>
              <input type="number" min={12} max={18} className="form-input" value={formData.fontSize || 14} onChange={(e) => handleChange('fontSize', Number(e.target.value))} />
              {errors.fontSize && <p className="text-rose-400 text-xs">{errors.fontSize}</p>}
            </div>
            <div>
              <label className="form-label">Header Background</label>
              <input type="color" className="w-full h-10 rounded border" value={formData.headerBackground || '#54bd95'} onChange={(e) => handleChange('headerBackground', e.target.value)} />
            </div>
          </div>
        </>
      );
    }

    return null;
  };

  return (
    <>
      <div className="fixed inset-0 bg-black/50 z-40" onClick={onClose} />
      <div className="fixed right-0 top-0 h-full w-full md:w-[44rem] lg:w-[38rem] bg-slate-900 border-l border-slate-700 z-50 flex flex-col">
        <div className="p-4 border-b border-slate-700 flex justify-between items-center">
          <div>
            <h3 className="text-xl font-bold">Widget Configuration</h3>
            <p className="text-slate-400 text-sm">Update your widget settings and preview in real-time.</p>
          </div>
          <button onClick={onClose} className="text-slate-300 hover:text-white">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="space-y-2">
            <label className="form-label">Widget Title <span className="text-rose-400">*</span></label>
            <input type="text" className="form-input" value={formData.title || ''} onChange={(e) => handleChange('title', e.target.value)} placeholder="Untitled" />
            {errors.title && <p className="text-rose-400 text-xs">{errors.title}</p>}
          </div>

          <div className="bg-slate-800/50 border border-slate-700 rounded p-3 space-y-1">
            <div className="text-xs text-slate-400">Widget Type</div>
            <div className="font-semibold text-slate-200">{widget.type === 'kpi' ? 'KPI' : widget.type === 'area' ? 'Area Chart' : widget.type === 'scatter' ? 'Scatter Plot' : widget.type === 'bar' ? 'Bar Chart' : widget.type === 'line' ? 'Line Chart' : widget.type === 'pie' ? 'Pie Chart' : 'Table'}</div>
          </div>

          <div>
            <label className="form-label">Description</label>
            <textarea className="form-input h-20" value={formData.description || ''} onChange={(e) => handleChange('description', e.target.value)} placeholder="Optional description..." />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="form-label">Width (columns)</label>
              <input type="number" min={1} className="form-input" value={formData.width || 1} onChange={(e) => handleChange('width', Number(e.target.value))} />
              {errors.width && <p className="text-rose-400 text-xs">{errors.width}</p>}
            </div>
            <div>
              <label className="form-label">Height (rows)</label>
              <input type="number" min={1} className="form-input" value={formData.height || 1} onChange={(e) => handleChange('height', Number(e.target.value))} />
              {errors.height && <p className="text-rose-400 text-xs">{errors.height}</p>}
            </div>
          </div>

          <div className="border-t border-slate-700 pt-3">
            <h4 className="text-sm text-slate-200 font-semibold">Data Settings</h4>
            {renderWidgetTypeFields()}
          </div>
        </div>

        <div className="p-4 border-t border-slate-700 flex gap-2">
          <button className="btn-primary flex-1" onClick={handleSave}>Save Settings</button>
          <button className="btn-secondary flex-1" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </>
  );
};

export default SettingsPanel;
