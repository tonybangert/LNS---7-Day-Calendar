'use client';

export default function EventDetail({ event, onEdit, onDelete, onClose }) {
  function formatTime(timeStr) {
    if (!timeStr) return null;
    const [hours, minutes] = timeStr.split(':').map(Number);
    const period = hours >= 12 ? 'PM' : 'AM';
    const displayHours = hours % 12 || 12;
    return `${displayHours}:${minutes.toString().padStart(2, '0')} ${period}`;
  }

  function formatDate(dateStr) {
    return new Date(dateStr + 'T00:00:00').toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50" onClick={onClose}>
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6" onClick={e => e.stopPropagation()}>
        <div className="flex items-start justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-800">{event.title}</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600 text-xl leading-none">&times;</button>
        </div>

        <div className="space-y-3 mb-6">
          <div className="flex items-start gap-2">
            <span className="text-gray-400 text-sm w-20 shrink-0">Date</span>
            <span className="text-gray-800 text-sm">{formatDate(event.date)}</span>
          </div>
          {event.time && (
            <div className="flex items-start gap-2">
              <span className="text-gray-400 text-sm w-20 shrink-0">Time</span>
              <span className="text-gray-800 text-sm">{formatTime(event.time)}</span>
            </div>
          )}
          {event.location && (
            <div className="flex items-start gap-2">
              <span className="text-gray-400 text-sm w-20 shrink-0">Location</span>
              <span className="text-gray-800 text-sm">{event.location}</span>
            </div>
          )}
          {event.description && (
            <div className="flex items-start gap-2">
              <span className="text-gray-400 text-sm w-20 shrink-0">Details</span>
              <span className="text-gray-800 text-sm whitespace-pre-wrap">{event.description}</span>
            </div>
          )}
        </div>

        <div className="flex justify-end gap-2">
          <button
            onClick={() => onDelete(event.id)}
            className="px-4 py-2 text-sm text-red-600 bg-red-50 rounded-lg hover:bg-red-100"
          >
            Delete
          </button>
          <button
            onClick={() => onEdit(event)}
            className="px-4 py-2 text-sm text-white bg-blue-600 rounded-lg hover:bg-blue-700"
          >
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}
