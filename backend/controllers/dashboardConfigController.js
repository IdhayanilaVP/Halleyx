const DashboardConfig = require('../models/DashboardConfig');

const getDashboardConfig = async (req, res) => {
  try {
    let config = await DashboardConfig.findOne();
    if (!config) {
      config = await DashboardConfig.create({ layout: [], widgets: [] });
    }
    res.json(config);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const saveDashboardConfig = async (req, res) => {
  try {
    const { layout, widgets } = req.body;
    if (!Array.isArray(layout) || !Array.isArray(widgets)) {
      return res.status(400).json({ error: 'layout and widgets must be arrays' });
    }

    const config = await DashboardConfig.findOneAndUpdate(
      {},
      { layout, widgets },
      { new: true, upsert: true, runValidators: true }
    );

    res.json(config);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports = { getDashboardConfig, saveDashboardConfig };
