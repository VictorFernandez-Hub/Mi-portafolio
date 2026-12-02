import express from 'express';
import profileRoutes from './routes/profile.routes.js';

const app = express();
const PORT = process.env.PROFILE_PORT || 4001;

app.use(express.json());

app.get('/health', (req, res) => {
  res.json({ service: 'profile-service', status: 'ok' });
});

app.use('/api/profile', profileRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Recurso no encontrado' });
});

app.listen(PORT, () => {
  console.log(`profile-service escuchando en puerto ${PORT}`);
});
