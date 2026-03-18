const Order = require('../models/Order');

// POST /orders - Create a new order
const createOrder = async (req, res) => {
  try {
    const { quantity, unitPrice } = req.body;
    const totalAmount = parseFloat(quantity) * parseFloat(unitPrice);
    const order = new Order({ ...req.body, totalAmount });
    const saved = await order.save();
    res.status(201).json(saved);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// GET /orders - Fetch all orders (optional date filters via ?from=&to=)
const getOrders = async (req, res) => {
  try {
    const { from, to } = req.query;
    const filter = {};
    if (from || to) {
      filter.createdAt = {};
      if (from) filter.createdAt.$gte = new Date(from);
      if (to) {
        const toDate = new Date(to);
        toDate.setHours(23, 59, 59, 999);
        filter.createdAt.$lte = toDate;
      }
    }
    const orders = await Order.find(filter).sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// PUT /orders/:id - Update an order
const updateOrder = async (req, res) => {
  try {
    const { quantity, unitPrice } = req.body;
    const totalAmount = parseFloat(quantity) * parseFloat(unitPrice);
    const updated = await Order.findByIdAndUpdate(
      req.params.id,
      { ...req.body, totalAmount },
      { new: true, runValidators: true }
    );
    if (!updated) return res.status(404).json({ error: 'Order not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

// DELETE /orders/:id - Delete an order
const deleteOrder = async (req, res) => {
  try {
    const deleted = await Order.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ error: 'Order not found' });
    res.json({ message: 'Order deleted successfully' });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { createOrder, getOrders, updateOrder, deleteOrder };
