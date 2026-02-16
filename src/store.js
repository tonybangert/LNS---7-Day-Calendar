import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';

const CHRONICLE_DIR = process.env.CHRONICLE_DATA_DIR || path.join(os.homedir(), '.chronicle');
const EVENTS_FILE = path.join(CHRONICLE_DIR, 'events.json');

function ensureStore() {
  if (!fs.existsSync(CHRONICLE_DIR)) {
    fs.mkdirSync(CHRONICLE_DIR, { recursive: true });
  }
  if (!fs.existsSync(EVENTS_FILE)) {
    fs.writeFileSync(EVENTS_FILE, JSON.stringify([], null, 2));
  }
}

export function loadEvents() {
  ensureStore();
  const data = fs.readFileSync(EVENTS_FILE, 'utf-8');
  return JSON.parse(data);
}

export function saveEvents(events) {
  ensureStore();
  fs.writeFileSync(EVENTS_FILE, JSON.stringify(events, null, 2));
}

export function addEvent(event) {
  const events = loadEvents();
  events.push(event);
  saveEvents(events);
  return event;
}

export function getEvent(id) {
  const events = loadEvents();
  return events.find(e => e.id === id);
}

export function updateEvent(id, updates) {
  const events = loadEvents();
  const index = events.findIndex(e => e.id === id);
  if (index === -1) return null;
  events[index] = { ...events[index], ...updates, updatedAt: new Date().toISOString() };
  saveEvents(events);
  return events[index];
}

export function deleteEvent(id) {
  const events = loadEvents();
  const index = events.findIndex(e => e.id === id);
  if (index === -1) return false;
  events.splice(index, 1);
  saveEvents(events);
  return true;
}
