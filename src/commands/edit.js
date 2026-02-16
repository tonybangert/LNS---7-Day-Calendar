import inquirer from 'inquirer';
import chalk from 'chalk';
import { loadEvents, updateEvent } from '../store.js';
import { validateDate, validateTime } from '../utils.js';

export async function editCommand(id) {
  const events = loadEvents();
  const event = events.find(e => e.id === id || e.id.startsWith(id));

  if (!event) {
    console.log(chalk.red(`Event not found with ID: ${id}`));
    return;
  }

  console.log(chalk.dim(`\nEditing: ${event.title}`));
  console.log(chalk.dim('Press Enter to keep current values.\n'));

  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'title',
      message: 'Title:',
      default: event.title,
      validate: input => input.trim() ? true : 'Title is required',
    },
    {
      type: 'input',
      name: 'date',
      message: 'Date (YYYY-MM-DD):',
      default: event.date,
      validate: validateDate,
    },
    {
      type: 'input',
      name: 'time',
      message: 'Time (HH:mm, optional):',
      default: event.time || '',
      validate: validateTime,
    },
    {
      type: 'input',
      name: 'description',
      message: 'Description:',
      default: event.description || '',
    },
    {
      type: 'input',
      name: 'location',
      message: 'Location:',
      default: event.location || '',
    },
  ]);

  const updated = updateEvent(event.id, {
    title: answers.title,
    date: answers.date,
    time: answers.time || null,
    description: answers.description || null,
    location: answers.location || null,
  });

  console.log(chalk.green('\n✔ Event updated successfully!'));
  console.log(`  ${chalk.bold(updated.title)} on ${updated.date}`);
}
