import React, { useState, useEffect } from 'react';
import { getOrders, deleteOrder } from '../../services/api';
import OrdersTable from './OrdersTable';
import OrderModal from './OrderModal';

const CustomerOrdersPage = () => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  const fetchOrders = async () => {
    try {
      setLoading(true);
      const res = await getOrders();
      setOrders(res.data);
    } catch (err) {
      console.error('Failed to fetch orders:', err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchOrders();
  }, []);

  const handleCreateNew = () => {
    setSelectedOrder(null);
    setIsModalOpen(true);
  };

  const handleEdit = (order) => {
    setSelectedOrder(order);
    setIsModalOpen(true);
  };

  const handleDelete = async (id) => {
    if (window.confirm('Are you sure you want to delete this order?')) {
      try {
        await deleteOrder(id);
        fetchOrders(); // refresh
      } catch (err) {
        console.error('Failed to delete order:', err);
        alert('Failed to delete order');
      }
    }
  };

  const closeModal = (didChange) => {
    setIsModalOpen(false);
    if (didChange) {
      fetchOrders();
    }
  };

  return (
    <div className="p-6 max-w-7xl mx-auto z-10 relative">
      <div className="grid grid-cols-1 md:grid-cols-[1fr_auto] gap-4 mb-6 bg-slate-900/65 border border-slate-700/50 rounded-2xl p-4 shadow-xl items-center">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-cyan-300 font-bold">Orders</p>
          <h1 className="text-3xl font-black text-white mt-1">Customer Sales Hub</h1>
          <p className="text-slate-300 mt-1 max-w-2xl">View orders, update status, and manage customer details in one polished workspace.</p>
        </div>
        <div className="flex items-center gap-2 justify-end">
          <div className="rounded-xl bg-gradient-to-r from-violet-600 to-blue-500 p-1 shadow-lg">
            <div className="bg-slate-900/90 rounded-lg p-2 flex items-center gap-2 text-xs text-slate-100">📈 28% monthly growth</div>
          </div>
        </div>
      </div>
      <div className="flex justify-between items-center mb-4">
        <div>
          <h2 className="text-2xl font-bold text-white mb-2">Customer Orders</h2>
          <p className="text-slate-400">Manage all customer orders and details</p>
        </div>
        <button className="btn-primary" onClick={handleCreateNew}>
          + Create Order
        </button>
      </div>

      <div className="glass-card shadow-lg p-0 overflow-hidden">
        {loading ? (
          <div className="p-12 flex justify-center">
            <div className="spinner"></div>
          </div>
        ) : (
          <OrdersTable 
            orders={orders} 
            onEdit={handleEdit} 
            onDelete={handleDelete} 
          />
        )}
      </div>

      {isModalOpen && (
        <OrderModal 
          order={selectedOrder} 
          onClose={closeModal} 
        />
      )}
    </div>
  );
};

export default CustomerOrdersPage;
