import { Router } from 'express';
import { readFileSync } from 'node:fs';

const projects = JSON.parse(
  readFileSync(new URL('../data/projects.json', import.meta.url), 'utf-8')
);

const router = Router();

// GET /api/projects?tech=react  -> filtra por tecnología
router.get('/', (req, res) => {
  const tech = req.query.tech?.toLowerCase();

  if (!tech) return res.json(projects);

  const filtered = projects.filter((p) =>
    p.stack.some((s) => s.toLowerCase() === tech)
  );
  res.json(filtered);
});

router.get('/:id', (req, res) => {
  const project = projects.find((p) => p.id === req.params.id);

  if (!project) {
    return res.status(404).json({ error: 'Proyecto no encontrado' });
  }
  res.json(project);
});

export default router;
