import { events } from '@/lib/content'

export function EventCard() {
  return (
    <>
      {events.map(event => (
        <div key={event.id} className="card grid md:grid-cols-[120px_1fr] md:gap-4">
          <div className="bg-red-900/20 border border-red-600 rounded-lg p-3 text-center mb-4 md:mb-0">
            <div className="text-2xl font-bold">{event.date}</div>
            <div className="text-xs text-gray-400">{event.city}</div>
          </div>
          <div>
            <h3 className="text-lg font-bold mb-1">{event.venue}</h3>
            <div className="text-gray-400 text-sm mb-3">{event.city}</div>
            <div className="flex gap-2">
              <a href={event.ticketUrl} className="button text-sm">Tickets</a>
              <button className="button ghost text-sm">Add to calendar</button>
            </div>
          </div>
        </div>
      ))}
    </>
  )
}
