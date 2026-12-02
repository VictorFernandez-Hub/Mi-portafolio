import { Router } from 'express';
import { readFileSync } from 'node:fs';

const profile = JSON.parse(
  readFileSync(new URL('../data/profile.json', import.meta.url), 'utf-8')
);

const router = Router();

// Perfil completo
router.get('/', (req, res) => {
  res.json(profile);
});

// Secciones individuales: /api/profile/experience, /skills, /education...
const sections = ['about', 'experience', 'education', 'skills', 'certifications'];

router.get('/:section', (req, res) => {
  const { section } = req.params;

  if (!sections.includes(section)) {
    return res.status(404).json({ error: `La sección "${section}" no existe` });
  }

  res.json(profile[section]);
});

export default router;
