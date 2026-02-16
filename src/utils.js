import { v4 as uuidv4 } from 'uuid';
import { format, parse, isValid } from 'date-fns';

export function generateId() {
  return uuidv4();
}

export function formatDate(dateStr) {
  const date = new Date(dateStr + 'T00:00:00');
  return format(date, 'EEEE, MMMM d, yyyy');
}

export function formatTime(timeStr) {
  if (!timeStr) return '';
  const [hours, minutes] = timeStr.split(':').map(Number);
  const period = hours >= 12 ? 'PM' : 'AM';
  const displayHours = hours % 12 || 12;
  return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
}

export function validateDate(input) {
  const regex = /^\d{4}-\d{2}-\d{2}$/;
  if (!regex.test(input)) return 'Date must be in YYYY-MM-DD format';
  const date = new Date(input + 'T00:00:00');
  if (!isValid(date)) return 'Invalid date';
  return true;
}

export function validateTime(input) {
  if (!input || input.trim() === '') return true;
  const regex = /^\d{2}:\d{2}$/;
  if (!regex.test(input)) return 'Time must be in HH:mm format (or leave empty)';
  const [hours, minutes] = input.split(':').map(Number);
  if (hours < 0 || hours > 23 || minutes < 0 || minutes > 59) return 'Invalid time';
  return true;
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
