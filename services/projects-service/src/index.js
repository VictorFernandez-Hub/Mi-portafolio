import express from 'express';
import projectRoutes from './routes/projects.routes.js';

const app = express();
const PORT = process.env.PROJECTS_PORT || 4002;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ service: 'projects-service', status: 'ok' });
});

app.use('/api/projects', projectRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Recurso no encontrado' });
});

app.listen(PORT, () => {
  console.log(`projects-service escuchando en puerto ${PORT}`);
});
