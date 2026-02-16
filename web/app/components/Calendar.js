'use client';

const DAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export default function Calendar({ year, month, events, selectedDate, onSelectDate, onPrevMonth, onNextMonth }) {
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date();
  const todayStr = `${today.getFullYear()}-${String(today.getMonth() + 1).padStart(2, '0')}-${String(today.getDate()).padStart(2, '0')}`;

  const monthName = new Date(year, month).toLocaleString('default', { month: 'long', year: 'numeric' });

  const eventsByDate = {};
  events.forEach(e => {
    if (!eventsByDate[e.date]) eventsByDate[e.date] = [];
    eventsByDate[e.date].push(e);
  });

  const cells = [];
  for (let i = 0; i < firstDay; i++) {
    cells.push(<div key={`empty-${i}`} className="h-20 border border-gray-100" />);
  }

  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const isToday = dateStr === todayStr;
    const isSelected = dateStr === selectedDate;
    const dayEvents = eventsByDate[dateStr] || [];

    cells.push(
      <button
        key={day}
        onClick={() => onSelectDate(dateStr)}
        className={`h-20 border border-gray-200 p-1 text-left transition-colors hover:bg-blue-50 ${
          isToday ? 'bg-blue-50 border-blue-300' : ''
        } ${isSelected ? 'ring-2 ring-blue-500' : ''}`}
      >
        <span className={`text-sm font-medium ${isToday ? 'text-blue-600' : 'text-gray-700'}`}>
          {day}
        </span>
        <div className="mt-1 flex flex-wrap gap-0.5">
          {dayEvents.slice(0, 3).map(e => (
            <div key={e.id} className="w-full truncate text-xs text-blue-700 bg-blue-100 rounded px-1">
              {e.title}
            </div>
          ))}
          {dayEvents.length > 3 && (
            <span className="text-xs text-gray-500">+{dayEvents.length - 3} more</span>
          )}
        </div>
      </button>
    );
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <button onClick={onPrevMonth} className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 text-gray-700">
          &larr; Prev
        </button>
        <h2 className="text-xl font-bold text-gray-800">{monthName}</h2>
        <button onClick={onNextMonth} className="px-3 py-1 rounded bg-gray-200 hover:bg-gray-300 text-gray-700">
          Next &rarr;
        </button>
      </div>
      <div className="grid grid-cols-7 gap-0">
        {DAYS.map(d => (
          <div key={d} className="text-center text-sm font-semibold text-gray-500 py-2 border-b border-gray-300">
            {d}
          </div>
        ))}
        {cells}
      </div>
    </div>
  );
}
