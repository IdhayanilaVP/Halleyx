const mongoose = require('mongoose');

const widgetSchema = new mongoose.Schema({
  id: { type: String, required: true },
  type: { type: String, required: true },
  title: { type: String, default: 'Untitled' },
  description: { type: String, default: '' },
  width: { type: Number, default: 4, min: 1 },
  height: { type: Number, default: 4, min: 1 },
  metric: { type: String, default: 'totalOrders' },
  aggregation: { type: String, default: 'Sum' },
  dataFormat: { type: String, default: 'Number' },
  decimalPrecision: { type: Number, default: 0, min: 0 },
  xAxis: { type: String, default: 'Product' },
  yAxis: { type: String, default: 'Total Amount' },
  chartColor: { type: String, default: '#22c55e' },
  showDataLabels: { type: Boolean, default: false },
  showLegend: { type: Boolean, default: true },
  tableColumns: { type: [String], default: ['Customer ID', 'Product', 'Total Amount', 'Status'] },
  sortBy: { type: String, default: 'Order Date' },
  pageSize: { type: Number, default: 5 },
  applyFilter: { type: Boolean, default: false },
  filterColumns: { type: [String], default: [] },
  fontSize: { type: Number, default: 14, min: 12, max: 18 },
  headerBackground: { type: String, default: '#54bd95' },
}, { _id: false });

const dashboardConfigSchema = new mongoose.Schema(
  {
    layout: {
      type: [
        {
          i: { type: String, required: true },
          x: { type: Number, required: true },
          y: { type: Number, required: true },
          w: { type: Number, required: true, min: 1 },
          h: { type: Number, required: true, min: 1 },
        },
      ],
      default: [],
    },
    widgets: { type: [widgetSchema], default: [] },
  },
  { timestamps: true }
);

module.exports = mongoose.model('DashboardConfig', dashboardConfigSchema);
