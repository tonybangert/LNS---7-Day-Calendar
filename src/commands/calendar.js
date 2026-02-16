import chalk from 'chalk';
import inquirer from 'inquirer';
import { loadEvents } from '../store.js';
import {
  startOfMonth, endOfMonth, getDay, getDaysInMonth,
  format, addMonths, subMonths
} from 'date-fns';

function renderCalendar(year, month, events) {
  const date = new Date(year, month, 1);
  const daysInMonth = getDaysInMonth(date);
  const startDay = getDay(date); // 0=Sunday

  const monthLabel = format(date, 'MMMM yyyy');

  // Build set of days that have events
  const eventDays = new Set();
  const monthStr = `${year}-${String(month + 1).padStart(2, '0')}`;
  for (const event of events) {
    if (event.date.startsWith(monthStr)) {
      const day = parseInt(event.date.split('-')[2], 10);
      eventDays.add(day);
    }
  }

  const today = new Date();
  const isCurrentMonth = today.getFullYear() === year && today.getMonth() === month;
  const todayDate = today.getDate();

  // Header
  console.log();
  console.log(chalk.bold.cyan(`      ${monthLabel}`));
  console.log(chalk.dim(' Su  Mo  Tu  We  Th  Fr  Sa'));

  // Build rows
  let row = '';
  for (let i = 0; i < startDay; i++) {
    row += '    ';
  }

  for (let day = 1; day <= daysInMonth; day++) {
    let cell = String(day).padStart(3, ' ');

    if (eventDays.has(day)) {
      cell += chalk.yellow('•');
    } else {
      cell += ' ';
    }

    if (isCurrentMonth && day === todayDate) {
      // Highlight today - strip the dot logic and re-apply
      const dayStr = String(day).padStart(3, ' ');
      if (eventDays.has(day)) {
        cell = chalk.bgBlue.white(dayStr) + chalk.yellow('•');
      } else {
        cell = chalk.bgBlue.white(dayStr) + ' ';
      }
    }

    row += cell;

    if ((startDay + day) % 7 === 0) {
      console.log(row);
      row = '';
    }
  }

  if (row.trim()) {
    console.log(row);
  }

  // Legend
  console.log();
  console.log(chalk.dim(`  ${chalk.yellow('•')} = has events   ${chalk.bgBlue.white(' ')} = today`));

  // Show events for this month
  const monthEvents = events
    .filter(e => e.date.startsWith(monthStr))
    .sort((a, b) => a.date.localeCompare(b.date) || (a.time || '').localeCompare(b.time || ''));

  if (monthEvents.length > 0) {
    console.log(chalk.bold(`\n  Events in ${format(date, 'MMMM')}:`));
    for (const event of monthEvents) {
      const timeStr = event.time ? chalk.dim(` at ${event.time}`) : '';
      console.log(`    ${chalk.white(event.date.split('-')[2])} - ${event.title}${timeStr}`);
    }
  }
  console.log();
}

export async function calendarCommand(monthArg) {
  const events = loadEvents();
  let currentDate = new Date();

  if (monthArg) {
    // Parse YYYY-MM format
    const match = monthArg.match(/^(\d{4})-(\d{2})$/);
    if (match) {
      currentDate = new Date(parseInt(match[1]), parseInt(match[2]) - 1, 1);
    } else {
      console.log(chalk.red('Invalid month format. Use YYYY-MM (e.g., 2026-02).'));
      return;
    }
  }

  let year = currentDate.getFullYear();
  let month = currentDate.getMonth();

  // Render with navigation
  while (true) {
    console.clear();
    renderCalendar(year, month, events);

    const { action } = await inquirer.prompt([
      {
        type: 'list',
        name: 'action',
        message: 'Navigate:',
        choices: [
          { name: '← Previous month', value: 'prev' },
          { name: '→ Next month', value: 'next' },
          { name: '⌂ Current month', value: 'today' },
          { name: '✕ Exit', value: 'exit' },
        ],
      },
    ]);

    if (action === 'prev') {
      const d = subMonths(new Date(year, month, 1), 1);
      year = d.getFullYear();
      month = d.getMonth();
    } else if (action === 'next') {
      const d = addMonths(new Date(year, month, 1), 1);
      year = d.getFullYear();
      month = d.getMonth();
    } else if (action === 'today') {
      const now = new Date();
      year = now.getFullYear();
      month = now.getMonth();
    } else {
      break;
    }
  }
}
