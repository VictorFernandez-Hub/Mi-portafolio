// Cada ruta pública del gateway apunta a un microservicio.
// En Docker las URLs se reemplazan con variables de entorno (ej: http://profile-service:4001)
export const services = [
  {
    name: 'profile-service',
    path: '/api/profile',
    url: process.env.PROFILE_SERVICE_URL || 'http://localhost:4001',
  },
  {
    name: 'projects-service',
    path: '/api/projects',
    url: process.env.PROJECTS_SERVICE_URL || 'http://localhost:4002',
  },
  {
    name: 'contact-service',
    path: '/api/contact',
    url: process.env.CONTACT_SERVICE_URL || 'http://localhost:4003',
  },
];

export const allowedOrigins = (process.env.CORS_ORIGINS || 'http://localhost:5173')
  .split(',')
  .map((o) => o.trim());
