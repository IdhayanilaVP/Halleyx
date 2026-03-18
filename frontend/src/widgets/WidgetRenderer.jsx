import React from 'react';
import KPICardWidget from './KPICardWidget';
import BarChartWidget from './BarChartWidget';
import PieChartWidget from './PieChartWidget';
import LineChartWidget from './LineChartWidget';
import AreaChartWidget from './AreaChartWidget';
import ScatterPlotWidget from './ScatterPlotWidget';
import DataTableWidget from './DataTableWidget';

const WidgetRenderer = ({ widget, data, mode = 'view' }) => {
  if (!widget) return null;

  const renderWidget = () => {
    switch (widget.type) {
      case 'kpi':
        return <KPICardWidget config={widget} data={data?.kpis} />;
      case 'bar':
        return <BarChartWidget config={widget} data={data?.ordersPerProduct} />;
      case 'pie':
        return <PieChartWidget config={widget} data={data?.ordersByStatus} />;
      case 'line':
        return <LineChartWidget config={widget} data={data?.ordersOverTime} />;
      case 'area':
        return <AreaChartWidget config={widget} data={data?.ordersOverTime} />;
      case 'scatter':
        return <ScatterPlotWidget config={widget} data={data?.quantityVsPrice} />;
      case 'table':
        return <DataTableWidget config={widget} data={data?.latestOrders} />;
      default:
        return <div className="p-4 text-slate-400 text-center">Unknown Widget</div>;
    }
  };

  return (
    <div className="h-full w-full flex flex-col pt-2 pb-1 relative">
      <h3 className="text-sm font-semibold text-slate-300 mb-3 px-1">
        {widget.title || widget.type.toUpperCase() + ' WIDGET'}
      </h3>
      <div className="flex-grow min-h-0">
        {data ? renderWidget() : (
          <div className="h-full flex items-center justify-center">
            <span className="spinner w-6 h-6 border-slate-600 border-t-blue-500"></span>
          </div>
        )}
      </div>
      
      {/* Interaction overlay for drag in edit mode so chart tooltips don't steal mouse events */}
      {mode === 'edit' && (
         <div className="absolute inset-0 z-10 cursor-move rounded" style={{ backgroundColor: 'rgba(0,0,0,0)' }} />
      )}
    </div>
  );
};

export default WidgetRenderer;
