
import {
  CalendarDays,
  Clock,
  MapPin,
  Camera,
  Pencil,
  Trash2,
  CalendarCheck,
} from 'lucide-react'

import { formatCurrency } from '../../lib/formatCurrency'

import {
  getOutstandingBalance,
  getPaymentStatus,
} from '../../lib/bookingService'

const statusStyles = {
  Pending: 'bg-amber-500/10 text-amber-400',
  Confirmed: 'bg-emerald-500/10 text-emerald-400',
  Completed: 'bg-blue-500/10 text-blue-400',
  Cancelled: 'bg-red-500/10 text-red-400',
}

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
  if (!time) return ''

  const [hours, minutes] = time.split(':')
  const hour = Number(hours)

  return `${hour % 12 || 12}:${minutes} ${
    hour >= 12 ? 'PM' : 'AM'
  }`
}

function Detail({ icon: Icon, children }) {
  return (
    <div className="flex items-center gap-2 text-sm text-neutral-400">
      <Icon
        size={16}
        className="shrink-0 text-neutral-500"
      />
      <span>{children}</span>
    </div>
  )
}

export default function BookingCard({
  booking,
  onEdit,
  onDelete,
}) {
  const total = Number(booking.totalPrice || 0)
  const paid = Number(booking.amountPaid || 0)

  const balance = getOutstandingBalance(booking)
  const paymentStatus = getPaymentStatus(booking)

  const progress = total > 0
    ? Math.min(100, Math.max(0, paid / total * 100))
    : 100

  const timeRange = [
    formatTime(booking.startTime),
    formatTime(booking.endTime),
  ].filter(Boolean).join(' – ')

  return (
    <section className="flex min-w-0 flex-col rounded-xl border border-neutral-800 bg-[#161616] p-5 transition-colors hover:border-neutral-700">

      {/* Booking heading */}
      <div className="flex items-start justify-between gap-3">

        <div className="min-w-0">
          <h2 className="break-words text-lg font-semibold">
            {booking.eventName}
          </h2>

          <p className="mt-1 text-sm text-neutral-400">
            {booking.clientName} · {booking.category}
          </p>
        </div>

        <span className={`shrink-0 rounded-md px-2 py-1 text-xs font-medium ${
          statusStyles[booking.status] ||
          'bg-neutral-800 text-neutral-400'
        }`}>
          {booking.status}
        </span>

      </div>

      {/* Session information */}
      <div className="mt-5 space-y-3">

        <Detail icon={CalendarDays}>
          {formatDate(booking.date)}
        </Detail>

        <Detail icon={Clock}>
          {timeRange || 'Time not specified'}
        </Detail>

        <Detail icon={MapPin}>
          {booking.location || 'Location not specified'}
        </Detail>

        <Detail icon={Camera}>
          Workflow: {booking.workflowStatus || 'Scheduled'}
        </Detail>

        {booking.deliveryDeadline && (
          <Detail icon={CalendarCheck}>
            Delivery: {formatDate(booking.deliveryDeadline)}
          </Detail>
        )}

      </div>

      {/* Financial information */}
      <div className="mt-5 border-t border-neutral-800 pt-5">

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-3">

          <div>
            <p className="text-xs text-neutral-500">
              Total value
            </p>
            <p className="mt-1 break-words text-sm font-semibold">
              {formatCurrency(total)}
            </p>
          </div>

          <div>
            <p className="text-xs text-neutral-500">
              Amount paid
            </p>
            <p className="mt-1 break-words text-sm font-semibold text-emerald-400">
              {formatCurrency(paid)}
            </p>
          </div>

          <div>
            <p className="text-xs text-neutral-500">
              Outstanding
            </p>
            <p className={`mt-1 break-words text-sm font-semibold ${
              balance > 0
                ? 'text-amber-400'
                : 'text-emerald-400'
            }`}>
              {formatCurrency(balance)}
            </p>
          </div>

        </div>

        {/* Payment progress */}
        <div className="mt-5">

          <div className="mb-2 flex justify-between text-xs">

            <span className="text-neutral-400">
              {paymentStatus}
            </span>

            <span className="text-neutral-400">
              {Math.round(progress)}%
            </span>

          </div>

          <div className="h-2 overflow-hidden rounded-full bg-neutral-800">

            <div
              className="h-full rounded-full bg-emerald-400 transition-all"
              style={{ width: `${progress}%` }}
            />

          </div>

        </div>

      </div>

      {/* Additional notes */}
      {booking.notes && (
        <div className="mt-4 rounded-lg bg-neutral-800/50 p-3">
          <p className="text-xs text-neutral-500">
            Notes
          </p>

          <p className="mt-1 whitespace-pre-wrap break-words text-xs leading-relaxed text-neutral-300">
            {booking.notes}
          </p>
        </div>
      )}

      {/* Card actions */}
      <div className="mt-auto flex gap-3 pt-5">

        <button
          onClick={() => onEdit(booking)}
          className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-neutral-700 px-3 py-3 text-sm transition-colors hover:bg-neutral-800"
        >
          <Pencil size={15} />
          Edit Booking
        </button>

        <button
          onClick={() => onDelete(booking.id)}
          aria-label={`Delete ${booking.eventName}`}
          className="rounded-lg bg-red-500/10 px-4 text-red-400 transition-colors hover:bg-red-500/20"
        >
          <Trash2 size={17} />
        </button>

      </div>

    </section>
  )
}
