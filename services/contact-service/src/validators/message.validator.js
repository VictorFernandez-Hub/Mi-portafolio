const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const clean = (value) => (typeof value === 'string' ? value.trim() : '');

export function validateMessage(body = {}) {
  const data = {
    name: clean(body.name),
    email: clean(body.email).toLowerCase(),
    subject: clean(body.subject),
    message: clean(body.message),
  };

  const errors = [];

  if (data.name.length < 2 || data.name.length > 80) {
    errors.push({ field: 'name', msg: 'El nombre debe tener entre 2 y 80 caracteres' });
  }
  if (!EMAIL_REGEX.test(data.email)) {
    errors.push({ field: 'email', msg: 'Ingresa un correo válido' });
  }
  if (data.subject.length > 120) {
    errors.push({ field: 'subject', msg: 'El asunto es demasiado largo' });
  }
  if (data.message.length < 10 || data.message.length > 2000) {
    errors.push({ field: 'message', msg: 'El mensaje debe tener entre 10 y 2000 caracteres' });
  }

  return { errors, data };
}
