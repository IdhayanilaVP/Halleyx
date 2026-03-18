import React, { useState, useRef, useEffect } from 'react';

const OrdersTable = ({ orders, onEdit, onDelete }) => {
  const [contextMenu, setContextMenu] = useState(null);
  const contextRef = useRef(null);

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (contextRef.current && !contextRef.current.contains(e.target)) {
        setContextMenu(null);
      }
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  const handleContextMenu = (e, order) => {
    e.preventDefault();
    setContextMenu({
      orderId: order._id,
      order: order,
      x: e.pageX,
      y: e.pageY
    });
  };

  const ActionMenu = ({ order }) => (
    <div className="relative group inline-block">
      <button className="text-slate-400 hover:text-white px-2">⋮</button>
      <div className="absolute right-0 mt-1 w-32 glass-card hidden group-hover:block z-50">
        <button 
          onClick={() => onEdit(order)}
          className="w-full text-left px-4 py-2 text-sm hover:bg-slate-700/50 text-slate-200"
        >
          Edit
        </button>
        <button 
          onClick={() => onDelete(order._id)}
          className="w-full text-left px-4 py-2 text-sm hover:bg-slate-700/50 text-red-400"
        >
          Delete
        </button>
      </div>
    </div>
  );

  if (!orders || orders.length === 0) {
    return <div className="p-8 text-center text-slate-400">No orders found. Create one.</div>;
  }

  return (
    <div className="w-full overflow-x-auto">
      <table className="data-table">
        <thead>
          <tr>
            <th>Order ID</th>
            <th>Customer</th>
            <th>Product</th>
            <th>Qty</th>
            <th>Total Amount</th>
            <th>Status</th>
            <th>Created By</th>
            <th>Date</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {orders.map(order => (
            <tr 
              key={order._id} 
              onContextMenu={(e) => handleContextMenu(e, order)}
            >
              <td className="font-mono text-xs text-slate-500">{order._id.slice(-6).toUpperCase()}</td>
              <td>
                <div className="font-medium text-white">{order.firstName} {order.lastName}</div>
                <div className="text-xs text-slate-500">{order.email}</div>
              </td>
              <td>{order.product}</td>
              <td>{order.quantity}</td>
              <td className="font-medium font-mono">${order.totalAmount.toFixed(2)}</td>
              <td>
                <span className={`badge badge-${order.status.toLowerCase().replace(' ', '-')}`}>
                  {order.status}
                </span>
              </td>
              <td className="text-sm">{order.createdBy}</td>
              <td className="text-sm text-slate-400">
                {new Date(order.createdAt).toLocaleDateString()}
              </td>
              <td>
                <ActionMenu order={order} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Global Context Menu (Right Click) */}
      {contextMenu && (
        <div 
          ref={contextRef}
          className="context-menu"
          style={{ top: contextMenu.y, left: contextMenu.x }}
        >
          <div className="context-menu-item" onClick={() => { onEdit(contextMenu.order); setContextMenu(null); }}>
             Edit
          </div>
          <div className="context-menu-item text-red-400" onClick={() => { onDelete(contextMenu.orderId); setContextMenu(null); }}>
             Delete
          </div>
        </div>
      )}
    </div>
  );
};

export default OrdersTable;
