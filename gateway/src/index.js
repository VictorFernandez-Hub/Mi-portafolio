import express from 'express';
import cors from 'cors';
import helmet from 'helmet';
import morgan from 'morgan';
import rateLimit from 'express-rate-limit';
import { createProxyMiddleware } from 'http-proxy-middleware';
import { services, allowedOrigins } from './config.js';

const app = express();
const PORT = process.env.GATEWAY_PORT || 4000;

// En producción (Render) el gateway está detrás de un proxy
app.set('trust proxy', 1);

app.use(helmet());
app.use(cors({ origin: allowedOrigins }));
app.use(morgan('dev'));

// Límite general y uno más estricto para el formulario de contacto
app.use('/api', rateLimit({ windowMs: 60 * 1000, limit: 100 }));
app.use(
  '/api/contact',
  rateLimit({
    windowMs: 15 * 60 * 1000,
    limit: 5,
    skip: (req) => req.method !== 'POST',
    message: { error: 'Demasiados mensajes, intenta más tarde.' },
  })
);

// Estado de todos los servicios
app.get('/api/health', async (req, res) => {
  const results = await Promise.all(
    services.map(async ({ name, url }) => {
      try {
        const r = await fetch(`${url}/health`, { signal: AbortSignal.timeout(2000) });
        return { name, status: r.ok ? 'ok' : 'error' };
      } catch {
        return { name, status: 'down' };
      }
    })
  );

  const allOk = results.every((s) => s.status === 'ok');
  res.status(allOk ? 200 : 503).json({ gateway: 'ok', services: results });
});

// Proxy hacia cada microservicio
for (const { path, url, name } of services) {
  app.use(
    createProxyMiddleware({
      target: url,
      changeOrigin: true,
      pathFilter: path,
      on: {
        error: (err, req, res) => {
          console.error(`[${name}] ${err.message}`);
          res.writeHead(502, { 'Content-Type': 'application/json' });
          res.end(JSON.stringify({ error: `${name} no disponible` }));
        },
      },
    })
  );
}

app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

app.listen(PORT, () => {
  console.log(`API Gateway en http://localhost:${PORT}`);
});
