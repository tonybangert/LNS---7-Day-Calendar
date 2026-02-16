'use client';

export default function EventList({ events, year, month, onSelectEvent, onAddEvent }) {
  const monthEvents = events
    .filter(e => {
      const d = new Date(e.date + 'T00:00:00');
      return d.getFullYear() === year && d.getMonth() === month;
    })
    .sort((a, b) => {
      if (a.date !== b.date) return a.date.localeCompare(b.date);
      return (a.time || '').localeCompare(b.time || '');
    });

  const monthName = new Date(year, month).toLocaleString('default', { month: 'long', year: 'numeric' });

  function formatTime(timeStr) {
    if (!timeStr) return '';
    const [hours, minutes] = timeStr.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-bold text-gray-800">Events in {monthName}</h3>
        <button
          onClick={onAddEvent}
          className="px-3 py-1.5 bg-blue-600 text-white text-sm rounded hover:bg-blue-700 transition-colors"
        >
          + Add Event
        </button>
      </div>
      {monthEvents.length === 0 ? (
        <p className="text-gray-500 text-sm">No events this month.</p>
      ) : (
        <ul className="space-y-2">
          {monthEvents.map(event => (
            <li key={event.id}>
              <button
                onClick={() => onSelectEvent(event)}
                className="w-full text-left p-3 rounded-lg border border-gray-200 hover:border-blue-300 hover:bg-blue-50 transition-colors"
              >
                <div className="font-medium text-gray-800">{event.title}</div>
                <div className="text-sm text-gray-500 mt-1">
                  {new Date(event.date + 'T00:00:00').toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })}
                  {event.time && ` at ${formatTime(event.time)}`}
                </div>
                {event.location && (
                  <div className="text-sm text-gray-400 mt-0.5">{event.location}</div>
                )}
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
