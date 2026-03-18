import React from 'react';

const DataTableWidget = ({ data, config }) => {
  if (!data || data.length === 0) return <div className="text-slate-500 flex items-center justify-center h-full text-sm">No data available</div>;

  const columns = config?.tableColumns || ['Customer ID', 'Customer Name', 'Product', 'Total Amount', 'Status'];
  const pageSize = config?.pageSize || 5;
  const sorted = [...data];
  const sortBy = config?.sortBy;
  if (sortBy === 'Ascending') sorted.sort((a, b) => (a.totalAmount ?? 0) - (b.totalAmount ?? 0));
  if (sortBy === 'Descending') sorted.sort((a, b) => (b.totalAmount ?? 0) - (a.totalAmount ?? 0));

  const rows = sorted.slice(0, pageSize);

  const cellValue = (order, col) => {
    switch (col) {
      case 'Customer ID': return order._id;
      case 'Customer Name': return `${order.firstName} ${order.lastName}`;
      case 'Email ID': return order.email;
      case 'Phone Number': return order.phone;
      case 'Address': return `${order.streetAddress}, ${order.city}`;
      case 'Order ID': return order._id;
      case 'Product': return order.product;
      case 'Quantity': return order.quantity;
      case 'Unit Price': return `$${order.unitPrice.toFixed(2)}`;
      case 'Total Amount': return `$${order.totalAmount.toFixed(2)}`;
      case 'Status': return order.status;
      case 'Created By': return order.createdBy;
      default: return '-';
    }
  };

  return (
    <div className="h-full overflow-y-auto pr-1 custom-scrollbar">
      <table className="w-full text-left text-xs text-slate-300">
        <thead className="sticky top-0 bg-slate-800/90 border-b border-slate-700 text-[11px] uppercase text-slate-400">
          <tr>
            {columns.map((col) => (
              <th key={col} className="px-2 py-2 font-semibold" style={{ backgroundColor: config?.headerBackground || '#154f3f' }}>{col}</th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-700/40">
          {rows.map((order) => (
            <tr key={order._id} className="hover:bg-slate-700/30 transition-colors">
              {columns.map((col) => (
                <td key={`${order._id}-${col}`} className="px-2 py-1" style={{ fontSize: `${config?.fontSize || 14}px` }}>{cellValue(order, col)}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default DataTableWidget;
