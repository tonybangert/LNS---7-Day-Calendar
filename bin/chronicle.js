#!/usr/bin/env node

import { Command } from 'commander';
import { addCommand } from '../src/commands/add.js';
import { listCommand } from '../src/commands/list.js';
import { viewCommand } from '../src/commands/view.js';
import { editCommand } from '../src/commands/edit.js';
import { deleteCommand } from '../src/commands/delete.js';
import { calendarCommand } from '../src/commands/calendar.js';

const program = new Command();

program
  .name('chronicle')
  .description('Chronicle Event Calendar - Manage your events from the terminal')
  .version('1.0.0');

program
  .command('add')
  .description('Add a new event')
  .action(addCommand);

program
  .command('list')
  .description('List events')
  .option('-w, --week', 'Show events for the current week')
  .option('-m, --month', 'Show events for the current month')
  .option('-a, --all', 'Show all events including past')
  .action(listCommand);

program
  .command('view <id>')
  .description('View full details of an event')
  .action(viewCommand);

program
  .command('edit <id>')
  .description('Edit an existing event')
  .action(editCommand);

program
  .command('delete <id>')
  .description('Delete an event')
  .action(deleteCommand);

program
  .command('calendar [month]')
  .description('Show interactive monthly calendar (optional: YYYY-MM)')
  .action(calendarCommand);

program.parse();
