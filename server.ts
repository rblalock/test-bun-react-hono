import { Hono } from 'hono';
import { serveStatic } from 'hono/bun';

const app = new Hono();

// API endpoints
app.get('/api/hello', (c) => {
  return c.json({ message: 'Hello from Hono!' });
});

app.get('/api/health', (c) => {
  const memoryUsage = process.memoryUsage();
  
  return c.json({ 
    status: 'healthy',
    timestamp: new Date().toISOString(),
    uptime: process.uptime(),
    environment: process.env.NODE_ENV || 'development',
    version: Bun.version,
    platform: process.platform,
    memory: {
      heapUsed: `${Math.round(memoryUsage.heapUsed / 1024 / 1024)}MB`,
      heapTotal: `${Math.round(memoryUsage.heapTotal / 1024 / 1024)}MB`,
      rss: `${Math.round(memoryUsage.rss / 1024 / 1024)}MB`
    },
    pid: process.pid
  });
});

app.get('/api/heartbeat', (c) => {
  const statuses = ['healthy', 'degraded', 'warning'];
  const selectedStatus = statuses[Math.floor(Math.random() * statuses.length)];
  const responseTime = Math.floor(Math.random() * 500) + 50; // 50-550ms
  
  return c.json({
    status: selectedStatus,
    timestamp: new Date().toISOString(),
    responseTime: `${responseTime}ms`
  });
});

// Serve static files
app.use('/*', serveStatic({ root: './public' }));

// Fallback for SPA
app.get('*', serveStatic({ path: './public/index.html' }));

const port = 3000;
console.log(`Server running at http://localhost:${port}`);

export default {
  port,
  fetch: app.fetch,
};
