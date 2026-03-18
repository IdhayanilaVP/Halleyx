const Order = require('../models/Order');

// Helper: build date filter from query params
const buildDateFilter = (filter) => {
  const now = new Date();
  const dateFilter = {};

  switch (filter) {
    case 'today': {
      const start = new Date(now);
      start.setHours(0, 0, 0, 0);
      dateFilter.$gte = start;
      break;
    }
    case '7days': {
      const start = new Date(now);
      start.setDate(start.getDate() - 7);
      dateFilter.$gte = start;
      break;
    }
    case '30days': {
      const start = new Date(now);
      start.setDate(start.getDate() - 30);
      dateFilter.$gte = start;
      break;
    }
    case '90days': {
      const start = new Date(now);
      start.setDate(start.getDate() - 90);
      dateFilter.$gte = start;
      break;
    }
    default:
      break; // 'all' - no filter
  }

  return Object.keys(dateFilter).length ? dateFilter : null;
};

// GET /dashboard-data
const getDashboardData = async (req, res) => {
  try {
    const { filter = 'all' } = req.query;
    const dateFilter = buildDateFilter(filter);
    const matchQuery = dateFilter ? { createdAt: dateFilter } : {};

    // ---- KPIs ----
    const totalOrders = await Order.countDocuments(matchQuery);
    const revenueAgg = await Order.aggregate([
      { $match: matchQuery },
      { $group: { _id: null, total: { $sum: '$totalAmount' } } },
    ]);
    const totalRevenue = revenueAgg[0]?.total || 0;

    const completedOrders = await Order.countDocuments({
      ...matchQuery,
      status: 'Completed',
    });
    const pendingOrders = await Order.countDocuments({
      ...matchQuery,
      status: 'Pending',
    });

    // ---- Orders per Product (Bar Chart) ----
    const ordersPerProduct = await Order.aggregate([
      { $match: matchQuery },
      { $group: { _id: '$product', count: { $sum: 1 } } },
      { $sort: { count: -1 } },
    ]);

    // ---- Orders by Status (Pie Chart) ----
    const ordersByStatus = await Order.aggregate([
      { $match: matchQuery },
      { $group: { _id: '$status', count: { $sum: 1 } } },
    ]);

    // ---- Orders Over Time (Line/Area Chart) - grouped by date ----
    const ordersOverTime = await Order.aggregate([
      { $match: matchQuery },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$createdAt' },
          },
          count: { $sum: 1 },
          revenue: { $sum: '$totalAmount' },
        },
      },
      { $sort: { _id: 1 } },
    ]);

    // ---- Quantity vs Unit Price (Scatter Plot) ----
    const quantityVsPrice = await Order.find(matchQuery)
      .select('quantity unitPrice product -_id')
      .lean();

    // ---- Latest Orders (Data Table) ----
    const latestOrders = await Order.find(matchQuery)
      .sort({ createdAt: -1 })
      .limit(10)
      .lean();

    res.json({
      kpis: { totalOrders, totalRevenue, completedOrders, pendingOrders },
      ordersPerProduct: ordersPerProduct.map((o) => ({
        label: o._id,
        count: o.count,
      })),
      ordersByStatus: ordersByStatus.map((o) => ({
        label: o._id,
        count: o.count,
      })),
      ordersOverTime: ordersOverTime.map((o) => ({
        date: o._id,
        count: o.count,
        revenue: o.revenue,
      })),
      quantityVsPrice,
      latestOrders,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getDashboardData };
