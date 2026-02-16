import inquirer from 'inquirer';
import chalk from 'chalk';
import { loadEvents, deleteEvent } from '../store.js';

export async function deleteCommand(id) {
  const events = loadEvents();
  const event = events.find(e => e.id === id || e.id.startsWith(id));

  if (!event) {
    console.log(chalk.red(`Event not found with ID: ${id}`));
    return;
  }

  console.log(`\n  ${chalk.bold(event.title)} on ${event.date}${event.time ? ' at ' + event.time : ''}`);

  const { confirm } = await inquirer.prompt([
    {
      type: 'confirm',
      name: 'confirm',
      message: 'Are you sure you want to delete this event?',
      default: false,
    },
  ]);

  if (confirm) {
    deleteEvent(event.id);
    console.log(chalk.green('✔ Event deleted.'));
  } else {
    console.log(chalk.dim('Cancelled.'));
  }
}
