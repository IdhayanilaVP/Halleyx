const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();
const { MongoMemoryServer } = require('mongodb-memory-server');

const orderRoutes = require('./routes/orderRoutes');
const dashboardRoutes = require('./routes/dashboardRoutes');
const dashboardConfigRoutes = require('./routes/dashboardConfigRoutes');

const app = express();

app.use(cors());
app.use(express.json());

app.use('/orders', orderRoutes);
app.use('/dashboard-data', dashboardRoutes);
app.use('/dashboard-config', dashboardConfigRoutes);

app.get('/', (req, res) => {
  res.json({ message: 'Custom Dashboard Builder API is running' });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: err.message || 'Internal Server Error' });
});

const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/dashboard_builder';
const DISABLE_INMEMORY_MONGO =
  String(process.env.DISABLE_INMEMORY_MONGO || '').toLowerCase() === 'true';

const connectMongo = async () => {
  try {
    await mongoose.connect(MONGO_URI, { useNewUrlParser: true, useUnifiedTopology: true });
    console.log('✅ Connected to MongoDB');
    return { mode: 'external' };
  } catch (err) {
    console.warn('⚠️ MongoDB connection failed:', err.message);
  }

  if (DISABLE_INMEMORY_MONGO) {
    throw new Error(
      'MongoDB is not reachable and DISABLE_INMEMORY_MONGO=true. Either start MongoDB or set MONGO_URI.'
    );
  }

  const mem = await MongoMemoryServer.create();
  const memUri = mem.getUri('dashboard_builder');
  await mongoose.connect(memUri, { useNewUrlParser: true, useUnifiedTopology: true });
  console.log('✅ Connected to in-memory MongoDB (mongodb-memory-server)');
  return { mode: 'in-memory', mem };
};

module.exports = { app, connectMongo };