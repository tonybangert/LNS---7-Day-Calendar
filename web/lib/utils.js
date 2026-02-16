import { v4 as uuidv4 } from 'uuid';

export function generateId() {
  return uuidv4();
}

export function createEvent(data) {
  const now = new Date().toISOString();
  return {
    id: generateId(),
    title: data.title,
    date: data.date,
    time: data.time || null,
    description: data.description || null,
    location: data.location || null,
    createdAt: now,
    updatedAt: now,
  };
}
