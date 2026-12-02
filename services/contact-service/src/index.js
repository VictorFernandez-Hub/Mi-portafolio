import express from 'express';
import contactRoutes from './routes/contact.routes.js';

const app = express();
const PORT = process.env.CONTACT_PORT || 4003;

app.use(express.json({ limit: '20kb' }));

app.get('/health', (req, res) => {
  res.json({ service: 'contact-service', status: 'ok' });
});

app.use('/api/contact', contactRoutes);

app.use((req, res) => {
  res.status(404).json({ error: 'Recurso no encontrado' });
});

app.listen(PORT, () => {
  console.log(`contact-service escuchando en puerto ${PORT}`);
});
