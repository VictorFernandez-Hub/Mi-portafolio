const BASE_URL = import.meta.env.VITE_API_URL || '/api';

async function request(path, options = {}) {
  const res = await fetch(`${BASE_URL}${path}`, {
    headers: { 'Content-Type': 'application/json' },
    ...options,
  });

  const body = await res.json().catch(() => ({}));

  if (!res.ok) {
    const error = new Error(body.error || 'Error de conexión con el servidor');
    error.details = body.errors || [];
    throw error;
  }
  return body;
}

export const api = {
  getProfile: () => request('/profile'),
  getProjects: () => request('/projects'),
  sendMessage: (data) =>
    request('/contact', { method: 'POST', body: JSON.stringify(data) }),
};
