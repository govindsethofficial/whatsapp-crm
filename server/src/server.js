import http from 'http';
import app from './app.js';
import env from './config/env.js';
import { connectDatabase } from './config/database.js';
import { seedDefaultAdmin } from './services/authService.js';

const startServer = async () => {
  await connectDatabase();
  await seedDefaultAdmin();

  const server = http.createServer(app);
  server.listen(env.port, () => {
    console.log(`Server running on port ${env.port}`);
  });
};

startServer();

