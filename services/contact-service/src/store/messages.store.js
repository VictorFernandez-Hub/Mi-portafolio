import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// Por ahora los mensajes se guardan en un archivo JSON.
// Más adelante se puede cambiar por MySQL o MongoDB sin tocar las rutas.
const FILE = fileURLToPath(new URL('../../data/messages.json', import.meta.url));

export async function getMessages() {
  try {
    return JSON.parse(await readFile(FILE, 'utf-8'));
  } catch {
    return [];
  }
}

export async function saveMessage(message) {
  const messages = await getMessages();
  messages.push(message);
  await mkdir(dirname(FILE), { recursive: true });
  await writeFile(FILE, JSON.stringify(messages, null, 2));
}
