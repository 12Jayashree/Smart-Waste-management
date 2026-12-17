
require('dotenv').config();

const app = require('./app');
const { connectDB, disconnectDB } = require('./config/db');

async function startServer() {
  if (!process.env.JWT_SECRET || process.env.JWT_SECRET.length < 32) {
    throw new Error('JWT_SECRET must be configured with at least 32 characters');
  }
  await connectDB();
  const port = Number(process.env.PORT) || 5000;
  const server = app.listen(port, () => console.log(`Smart Waste Management API listening on port ${port}`));

  const shutdown = () => {
    server.close(() => {
      disconnectDB().then(() => process.exit(0)).catch((error) => {
        console.error('Error closing MongoDB connection:', error.message);
        process.exit(1);
      });
    });
  };
  process.once('SIGINT', shutdown);
  process.once('SIGTERM', shutdown);
  return server;
}

if (require.main === module) {
  startServer().catch((error) => {
    console.error('Unable to start API:', error.message);
    process.exit(1);
  });
}

module.exports = { app, startServer };
