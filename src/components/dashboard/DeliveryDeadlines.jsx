
import {
  AlertCircle,
  PackageCheck,
  ArrowRight,
  CheckCircle,
} from 'lucide-react'

import { Link } from 'react-router-dom'

function formatDate(date) {
  return new Date(`${date}T00:00:00`)
    .toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    })
}

export default function DeliveryDeadlines({
  deadlines = [],
}) {
  const overdueCount = deadlines.filter(
    (booking) => booking.isOverdue
  ).length

  return (
    <section className="rounded-xl border border-neutral-800 bg-[#161616] p-5">

      {/* Header */}
      <div className="flex items-center justify-between gap-3">

        <div>

          <h2 className="text-lg font-semibold">
            Delivery Deadlines
          </h2>

          <p className="mt-1 text-xs text-neutral-500">
            Keep track of outstanding deliveries
          </p>

        </div>

        <Link
          to="/bookings?view=calendar"
          className="flex items-center gap-1 text-xs text-neutral-400 hover:text-white"
        >
          Calendar
          <ArrowRight size={14} />
        </Link>

      </div>

      {/* Overdue summary */}
      {overdueCount > 0 && (
        <div className="mt-4 flex items-center gap-2 rounded-lg border border-red-500/20 bg-red-500/10 p-3">

          <AlertCircle
            size={17}
            className="shrink-0 text-red-400"
          />

          <p className="text-xs text-red-400">
            {overdueCount} overdue {
              overdueCount === 1
                ? 'delivery'
                : 'deliveries'
            } require your attention.
          </p>

        </div>
      )}

      {/* Empty state */}
      {deadlines.length === 0 && (
        <div className="py-12 text-center">

          <CheckCircle
            size={32}
            className="mx-auto mb-3 text-emerald-400"
          />

          <p className="text-sm text-neutral-400">
            No outstanding delivery deadlines
          </p>

          <p className="mt-2 text-xs text-neutral-500">
            You're all caught up with recorded deadlines.
          </p>

        </div>
      )}

      {/* Deadline list */}
      <div className="mt-4 divide-y divide-neutral-800">

        {deadlines.slice(0, 5).map((booking) => {

          const Icon = booking.isOverdue
            ? AlertCircle
            : PackageCheck

          return (
            <div
              key={booking.id}
              className="flex items-center gap-3 py-4"
            >

              <div className={`shrink-0 rounded-lg p-3 ${
                booking.isOverdue
                  ? 'bg-red-500/10 text-red-400'
                  : 'bg-blue-500/10 text-blue-400'
              }`}>

                <Icon size={19} />

              </div>

              <div className="min-w-0 flex-1">

                <h3 className="truncate text-sm font-medium">
                  {booking.eventName}
                </h3>

                <p className="mt-1 text-xs text-neutral-500">
                  {booking.workflowStatus || 'Scheduled'}
                </p>

                <p className={`mt-1 text-xs ${
                  booking.isOverdue
                    ? 'text-red-400'
                    : 'text-neutral-400'
                }`}>
                  Due: {formatDate(
                    booking.deliveryDeadline
                  )}
                </p>

              </div>

              <span className={`shrink-0 rounded-md px-2 py-1 text-[10px] ${
                booking.isOverdue
                  ? 'bg-red-500/10 text-red-400'
                  : 'bg-blue-500/10 text-blue-400'
              }`}>
                {booking.isOverdue
                  ? 'Overdue'
                  : 'Upcoming'}
              </span>

            </div>
          )
        })}

      </div>

    </section>
  )
}
