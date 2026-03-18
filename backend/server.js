const { app, connectMongo } = require('./app');

const PORT = parseInt(process.env.PORT, 10) || 5000;

const getNextPort = (port) => {
  const nextPort = port + 1;
  if (nextPort >= 65535) {
    throw new Error('No free ports available. Please set PORT to an available port under 65535.');
  }
  return nextPort;
};

const startHttpServer = (port) => {
  const server = app.listen(port, () => {
    console.log(`🚀 Server running on http://localhost:${port}`);
  });

  server.on('error', (err) => {
    if (err.code === 'EADDRINUSE') {
      const nextPort = getNextPort(port);
      console.warn(`⚠️ Port ${port} in use, trying ${nextPort}...`);
      startHttpServer(nextPort);
    } else {
      console.error('❌ Server error:', err);
      process.exit(1);
    }
  });
};

(async () => {
  try {
    await connectMongo();
    startHttpServer(PORT);
  } catch (err) {
    console.error('❌ Startup error:', err.message || err);
    process.exit(1);
  }
})();
