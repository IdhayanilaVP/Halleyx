const { app, connectMongo } = require('../backend/app');

let connectionPromise;

module.exports = async (req, res) => {
  if (!connectionPromise) {
    connectionPromise = connectMongo();
  }
  try {
    await connectionPromise;
  } catch (err) {
    console.error('API startup DB error:', err);
    res.status(500).json({ error: 'Database connection failed' });
    return;
  }

  return app(req, res);
};