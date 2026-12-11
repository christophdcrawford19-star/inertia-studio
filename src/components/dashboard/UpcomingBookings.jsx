
import {
  CalendarDays,
  Clock,
  ArrowRight,
} from 'lucide-react'

import { Link } from 'react-router-dom'

function formatDate(date) {
  if (!date) return 'Not specified'

  return new Date(`${date}T00:00:00`)
    .toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
}

function formatTime(time) {
  if (!time) return 'Time not specified'

  const [hours, minutes] = time.split(':')
  const hour = Number(hours)

  return `${hour % 12 || 12}:${minutes} ${
    hour >= 12 ? 'PM' : 'AM'
  }`
}

export default function UpcomingBookings({
  bookings = [],
}) {
  return (
    <section className="rounded-xl border border-neutral-800 bg-[#161616] p-5">

      {/* Header */}
      <div className="flex items-center justify-between gap-3">

        <div>
          <h2 className="text-lg font-semibold">
            Upcoming Bookings
          </h2>

          <p className="mt-1 text-xs text-neutral-500">
            Your next photography sessions
          </p>
        </div>

        <Link
          to="/bookings"
          className="flex items-center gap-1 text-xs text-neutral-400 hover:text-white"
        >
          View all
          <ArrowRight size={14} />
        </Link>

      </div>

      {/* Empty state */}
      {bookings.length === 0 && (
        <div className="py-12 text-center">

          <CalendarDays
            size={32}
            className="mx-auto mb-3 text-neutral-600"
          />

          <p className="text-sm text-neutral-400">
            No upcoming bookings
          </p>

          <Link
            to="/bookings?action=new"
            className="mt-3 inline-block text-xs text-neutral-500 underline hover:text-white"
          >
            Create a booking
          </Link>

        </div>
      )}

      {/* Upcoming sessions */}
      <div className="mt-4 divide-y divide-neutral-800">

        {bookings.slice(0, 5).map((booking) => (
          <div
            key={booking.id}
            className="flex items-center gap-3 py-4"
          >

            <div className="shrink-0 rounded-lg bg-neutral-800 p-3">

              <CalendarDays
                size={19}
                className="text-neutral-300"
              />

            </div>

            <div className="min-w-0 flex-1">

              <h3 className="truncate text-sm font-medium">
                {booking.eventName}
              </h3>

              <p className="mt-1 truncate text-xs text-neutral-500">
                {booking.clientName} · {booking.category}
              </p>

              <div className="mt-2 flex flex-wrap items-center gap-2 text-xs text-neutral-400">

                <span>
                  {formatDate(booking.date)}
                </span>

                <span className="flex items-center gap-1">

                  <Clock size={12} />

                  {formatTime(booking.startTime)}

                </span>

              </div>

            </div>

            <span className={`shrink-0 rounded-md px-2 py-1 text-[10px] font-medium ${
              booking.status === 'Confirmed'
                ? 'bg-emerald-500/10 text-emerald-400'
                : 'bg-amber-500/10 text-amber-400'
            }`}>
              {booking.status}
            </span>

          </div>
        ))}

      </div>

    </section>
  )
}
