import inquirer from 'inquirer';
import chalk from 'chalk';
import { addEvent } from '../store.js';
import { createEvent, validateDate, validateTime } from '../utils.js';

export async function addCommand() {
  const answers = await inquirer.prompt([
    {
      type: 'input',
      name: 'title',
      message: 'Event title:',
      validate: input => input.trim() ? true : 'Title is required',
    },
    {
      type: 'input',
      name: 'date',
      message: 'Date (YYYY-MM-DD):',
      validate: validateDate,
    },
    {
      type: 'input',
      name: 'time',
      message: 'Time (HH:mm, optional):',
      validate: validateTime,
    },
    {
      type: 'input',
      name: 'description',
      message: 'Description (optional):',
    },
    {
      type: 'input',
      name: 'location',
      message: 'Location (optional):',
    },
  ]);

  const event = createEvent(answers);
  addEvent(event);

  console.log(chalk.green('\n✔ Event created successfully!'));
  console.log(chalk.dim(`  ID: ${event.id}`));
  console.log(`  ${chalk.bold(event.title)} on ${event.date}${event.time ? ' at ' + event.time : ''}`);
}
