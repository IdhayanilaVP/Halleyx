import React from 'react';

const KPI_MAP = {
  'totalOrders': 'Total Orders',
  'totalRevenue': 'Total Revenue',
  'completedOrders': 'Completed Orders',
  'pendingOrders': 'Pending Orders',
};

const KPICardWidget = ({ config, data }) => {
  if (!data) return <div className="text-slate-500 text-sm">No data</div>;

  const metricKey = config.metric || 'totalOrders';
  let value = data[metricKey] ?? 0;

  if (config.aggregation === 'Average') {
    if (metricKey === 'totalRevenue' || metricKey === 'pendingOrders') {
      value = value / Math.max(1, data.totalOrders || 1);
    }
  }

  const formatted = config.dataFormat === 'Currency'
    ? `$${Number(value).toLocaleString(undefined, { minimumFractionDigits: Number.isInteger(config.decimalPrecision) ? config.decimalPrecision : 0 })}`
    : Number(value).toLocaleString(undefined, { minimumFractionDigits: Number.isInteger(config.decimalPrecision) ? config.decimalPrecision : 0 });

  return (
    <div className="h-full flex flex-col justify-center relative z-10 p-2">
      <div className="text-3xl font-bold text-white">{formatted}</div>
      <div className="text-xs uppercase tracking-wide text-slate-400">{KPI_MAP[metricKey] || metricKey}</div>
      {config.description && <div className="pt-1 text-[11px] text-slate-300">{config.description}</div>}
    </div>
  );
};

export default KPICardWidget;
