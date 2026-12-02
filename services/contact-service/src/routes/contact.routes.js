import { Router } from 'express';
import { randomUUID } from 'node:crypto';
import { validateMessage } from '../validators/message.validator.js';
import { saveMessage, getMessages } from '../store/messages.store.js';

const router = Router();

router.post('/', async (req, res) => {
  const { errors, data } = validateMessage(req.body);

  if (errors.length > 0) {
    return res.status(400).json({ errors });
  }

  const message = {
    id: randomUUID(),
    ...data,
    createdAt: new Date().toISOString(),
  };

  try {
    await saveMessage(message);
    res.status(201).json({ ok: true, message: 'Mensaje recibido. ¡Gracias por escribir!' });
  } catch (err) {
    console.error('Error guardando mensaje:', err.message);
    res.status(500).json({ error: 'No se pudo guardar el mensaje' });
  }
});

// Solo para el dueño del portafolio: requiere la cabecera x-admin-key
router.get('/messages', async (req, res) => {
  const adminKey = process.env.ADMIN_KEY;

  if (!adminKey || req.get('x-admin-key') !== adminKey) {
    return res.status(401).json({ error: 'No autorizado' });
  }

  res.json(await getMessages());
});

export default router;
