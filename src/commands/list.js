import chalk from 'chalk';
import Table from 'cli-table3';
import { loadEvents } from '../store.js';
import { formatDate, formatTime } from '../utils.js';
import { startOfWeek, endOfWeek, startOfMonth, endOfMonth, isWithinInterval, compareAsc } from 'date-fns';

export function listCommand(options) {
  const events = loadEvents();

  if (events.length === 0) {
    console.log(chalk.yellow('No events found. Use "chronicle add" to create one.'));
    return;
  }

  let filtered = events;
  const today = new Date();

  if (options.week) {
    const start = startOfWeek(today, { weekStartsOn: 0 });
    const end = endOfWeek(today, { weekStartsOn: 0 });
    filtered = events.filter(e => {
      const d = new Date(e.date + 'T00:00:00');
      return isWithinInterval(d, { start, end });
    });
  } else if (options.month) {
    const start = startOfMonth(today);
    const end = endOfMonth(today);
    filtered = events.filter(e => {
      const d = new Date(e.date + 'T00:00:00');
      return isWithinInterval(d, { start, end });
    });
  } else if (!options.all) {
    // Default: show upcoming events (today and future)
    const todayStr = today.toISOString().split('T')[0];
    filtered = events.filter(e => e.date >= todayStr);
  }

  filtered.sort((a, b) => compareAsc(new Date(a.date + 'T00:00:00'), new Date(b.date + 'T00:00:00')));

  if (filtered.length === 0) {
    console.log(chalk.yellow('No events found for the selected period.'));
    return;
  }

  const table = new Table({
    head: [
      chalk.cyan('ID'),
      chalk.cyan('Date'),
      chalk.cyan('Time'),
      chalk.cyan('Title'),
      chalk.cyan('Location'),
    ],
    colWidths: [10, 14, 10, 30, 20],
    style: { head: [] },
  });

  for (const event of filtered) {
    table.push([
      event.id.slice(0, 8),
      event.date,
      event.time || '-',
      event.title,
      event.location || '-',
    ]);
  }

  console.log(`\n${chalk.bold('Events')} (${filtered.length} found)\n`);
  console.log(table.toString());
}
