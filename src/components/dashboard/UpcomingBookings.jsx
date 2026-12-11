
import { CalendarDays, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { upcomingBookings } from '../../lib/dashboardData'

export default function UpcomingBookings() {
  return (
    <section className="rounded-xl border border-neutral-800 bg-[#161616] p-5 md:p-6">

      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold">
          Upcoming Bookings
        </h2>

        <CalendarDays
          size={20}
          className="text-neutral-500"
        />
      </div>

      <p className="mt-1 text-sm text-neutral-500">
        Your upcoming photography sessions.
      </p>

      <div className="mt-6 divide-y divide-neutral-800">

        {upcomingBookings.map((booking) => {
          const date = new Date(`${booking.date}T00:00:00`)

          return (
            <div
              key={booking.id}
              className="flex items-center gap-4 py-4"
            >

              <div className="flex min-w-14 flex-col items-center rounded-lg bg-neutral-800 p-2">

                <span className="text-xl font-semibold">
                  {date.getDate()}
                </span>

                <span className="text-xs uppercase text-neutral-400">
                  {date.toLocaleDateString('en-GB', {
                    month: 'short',
                  })}
                </span>

              </div>

              <div className="min-w-0 flex-1">
                <h3 className="text-sm font-medium">
                  {booking.name}
                </h3>

                <p className="mt-1 text-xs text-neutral-400">
                  {booking.type}
                </p>

                <p className="mt-1 text-xs text-neutral-500">
                  {booking.time}
                </p>
              </div>

            </div>
          )
        })}

      </div>

      <Link
        to="/bookings"
        className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-neutral-800 py-3 text-sm text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white"
      >
        View all bookings
        <ArrowRight size={16} />
      </Link>

    </section>
  )
}
