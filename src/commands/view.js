import chalk from 'chalk';
import { loadEvents } from '../store.js';
import { formatDate, formatTime } from '../utils.js';

export function viewCommand(id) {
  const events = loadEvents();
  const event = events.find(e => e.id === id || e.id.startsWith(id));

  if (!event) {
    console.log(chalk.red(`Event not found with ID: ${id}`));
    return;
  }

  console.log(`\n${chalk.bold.underline(event.title)}\n`);
  console.log(`  ${chalk.dim('ID:')}          ${event.id}`);
  console.log(`  ${chalk.dim('Date:')}        ${formatDate(event.date)}`);
  if (event.time) {
    console.log(`  ${chalk.dim('Time:')}        ${formatTime(event.time)}`);
  }
  if (event.location) {
    console.log(`  ${chalk.dim('Location:')}    ${event.location}`);
  }
  if (event.description) {
    console.log(`  ${chalk.dim('Description:')} ${event.description}`);
  }
  console.log(`  ${chalk.dim('Created:')}     ${new Date(event.createdAt).toLocaleString()}`);
  console.log(`  ${chalk.dim('Updated:')}     ${new Date(event.updatedAt).toLocaleString()}`);
  console.log();
}
