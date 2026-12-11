
import {
  CalendarDays,
  Camera,
  SlidersHorizontal,
  PackageCheck,
  CheckCircle,
  ChevronLeft,
  ChevronRight,
  Pencil,
  AlertCircle,
  Clock,
} from 'lucide-react'

import { WORKFLOW_STATUSES } from '../../lib/constants'
import { formatCurrency } from '../../lib/formatCurrency'
import { getOutstandingBalance } from '../../lib/bookingService'

const stageConfig = {
  Scheduled: {
    icon: CalendarDays,
    color: 'text-amber-400',
    dot: 'bg-amber-400',
  },
  Photographed: {
    icon: Camera,
    color: 'text-blue-400',
    dot: 'bg-blue-400',
  },
  Editing: {
    icon: SlidersHorizontal,
    color: 'text-purple-400',
    dot: 'bg-purple-400',
  },
  'Ready for Delivery': {
    icon: PackageCheck,
    color: 'text-teal-400',
    dot: 'bg-teal-400',
  },
  Delivered: {
    icon: CheckCircle,
    color: 'text-emerald-400',
    dot: 'bg-emerald-400',
  },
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

function getToday() {
  const now = new Date()

  return [
    now.getFullYear(),
    String(now.getMonth() + 1).padStart(2, '0'),
    String(now.getDate()).padStart(2, '0'),
  ].join('-')
}

function isOverdue(booking) {
  return Boolean(
    booking.deliveryDeadline &&
    booking.deliveryDeadline < getToday() &&
    booking.workflowStatus !== 'Delivered' &&
    booking.status !== 'Cancelled'
  )
}

function WorkflowCard({
  booking,
  stageIndex,
  onMove,
  onEdit,
}) {
  const overdue = isOverdue(booking)

  const balance = getOutstandingBalance(booking)

  const isFirst = stageIndex === 0

  const isLast =
    stageIndex === WORKFLOW_STATUSES.length - 1

  return (
    <article className="space-y-3 rounded-xl border border-neutral-700 bg-[#202020] p-4">

      {/* Booking heading */}
      <div className="flex items-start justify-between gap-2">

        <div className="min-w-0">

          <h3 className="break-words text-sm font-semibold">
            {booking.eventName}
          </h3>

          <p className="mt-1 text-xs text-neutral-400">
            {booking.clientName}
          </p>

        </div>

        <button
          onClick={() => onEdit(booking)}
          aria-label={`Edit ${booking.eventName}`}
          className="shrink-0 rounded-md p-1.5 text-neutral-400 hover:bg-neutral-700 hover:text-white"
        >
          <Pencil size={14} />
        </button>

      </div>

      {/* Category */}
      <span className="inline-block rounded-md bg-neutral-700/60 px-2 py-1 text-[11px] text-neutral-300">
        {booking.category}
      </span>

      {/* Session date */}
      <div className="flex items-center gap-2 text-xs text-neutral-400">

        <CalendarDays size={14} />

        {formatDate(booking.date)}

      </div>

      {/* Delivery deadline */}
      {booking.deliveryDeadline && (
        <div className={`flex items-center gap-2 text-xs ${
          overdue
            ? 'text-red-400'
            : 'text-neutral-400'
        }`}>

          {overdue
            ? <AlertCircle size={14} />
            : <Clock size={14} />
          }

          Due: {formatDate(booking.deliveryDeadline)}

        </div>
      )}

      {/* Overdue warning */}
      {overdue && (
        <div className="rounded-md bg-red-500/10 px-2 py-2 text-xs text-red-400">
          Delivery overdue
        </div>
      )}

      {/* Payment information */}
      <div className="border-t border-neutral-700 pt-3">

        <p className="text-xs text-neutral-500">
          Outstanding balance
        </p>

        <p className={`mt-1 text-sm font-medium ${
          balance > 0
            ? 'text-amber-400'
            : 'text-emerald-400'
        }`}>
          {balance > 0
            ? formatCurrency(balance)
            : 'Fully paid'
          }
        </p>

      </div>

      {/* Workflow navigation */}
      <div className="flex items-center gap-2 border-t border-neutral-700 pt-3">

        <button
          disabled={isFirst}
          onClick={() =>
            onMove(
              booking.id,
              WORKFLOW_STATUSES[stageIndex - 1]
            )
          }
          aria-label="Move to previous stage"
          className="rounded-md border border-neutral-700 p-2 hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-30"
        >
          <ChevronLeft size={16} />
        </button>

        <button
          disabled={isLast}
          onClick={() =>
            onMove(
              booking.id,
              WORKFLOW_STATUSES[stageIndex + 1]
            )
          }
          className="flex flex-1 items-center justify-center gap-1 rounded-md border border-neutral-700 px-2 py-2 text-xs hover:bg-neutral-700 disabled:cursor-not-allowed disabled:opacity-30"
        >
          {isLast ? 'Delivered' : 'Next Stage'}

          {!isLast && <ChevronRight size={14} />}

        </button>

      </div>

    </article>
  )
}

function WorkflowSummary({
  title,
  value,
  icon: Icon,
  color = 'text-white',
}) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-[#161616] p-4">

      <div className="flex items-center justify-between gap-2">

        <p className="text-xs text-neutral-400">
          {title}
        </p>

        <Icon size={17} className={color} />

      </div>

      <p className={`mt-3 text-2xl font-semibold ${color}`}>
        {value}
      </p>

    </div>
  )
}

export default function BookingWorkflow({
  bookings,
  onMove,
  onEdit,
}) {
  const activeBookings = bookings.filter(
    (booking) => booking.status !== 'Cancelled'
  )

  const inProgress = activeBookings.filter(
    (booking) => booking.workflowStatus !== 'Delivered'
  )

  const editing = activeBookings.filter(
    (booking) => booking.workflowStatus === 'Editing'
  )

  const delivered = activeBookings.filter(
    (booking) => booking.workflowStatus === 'Delivered'
  )

  const overdue = activeBookings.filter(isOverdue)

  return (
    <div className="min-w-0 space-y-5">

      {/* Workflow heading */}
      <div>

        <h2 className="text-lg font-semibold">
          Production Workflow
        </h2>

        <p className="mt-1 text-sm text-neutral-500">
          Track your photography sessions from
          scheduling to final delivery.
        </p>

      </div>

      {/* Workflow summary */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">

        <WorkflowSummary
          title="In Progress"
          value={inProgress.length}
          icon={Camera}
        />

        <WorkflowSummary
          title="Currently Editing"
          value={editing.length}
          icon={SlidersHorizontal}
          color="text-purple-400"
        />

        <WorkflowSummary
          title="Overdue Deliveries"
          value={overdue.length}
          icon={AlertCircle}
          color="text-red-400"
        />

        <WorkflowSummary
          title="Delivered"
          value={delivered.length}
          icon={CheckCircle}
          color="text-emerald-400"
        />

      </div>

      {/* Workflow board */}
      <div className="overflow-x-auto pb-4">

        <div className="flex min-w-max items-start gap-4">

          {WORKFLOW_STATUSES.map((stage, stageIndex) => {

            const config = stageConfig[stage]

            const Icon = config.icon

            const stageBookings = activeBookings
              .filter((booking) => {

                const currentStage =
                  WORKFLOW_STATUSES.includes(
                    booking.workflowStatus
                  )
                    ? booking.workflowStatus
                    : 'Scheduled'

                return currentStage === stage
              })
              .sort((a, b) => {

                const overdueDifference =
                  Number(isOverdue(b)) -
                  Number(isOverdue(a))

                if (overdueDifference !== 0) {
                  return overdueDifference
                }

                return (
                  a.deliveryDeadline || '9999-12-31'
                ).localeCompare(
                  b.deliveryDeadline || '9999-12-31'
                )
              })

            return (
              <section
                key={stage}
                className="min-h-80 w-[260px] shrink-0 rounded-xl border border-neutral-800 bg-[#161616] p-3"
              >

                {/* Column heading */}
                <div className="mb-4 flex items-center gap-2 px-1 py-2">

                  <Icon
                    size={17}
                    className={config.color}
                  />

                  <h3 className="flex-1 text-sm font-medium">
                    {stage}
                  </h3>

                  <span className="rounded-md bg-neutral-800 px-2 py-1 text-xs text-neutral-400">
                    {stageBookings.length}
                  </span>

                </div>

                {/* Column bookings */}
                <div className="space-y-3">

                  {stageBookings.map((booking) => (
                    <WorkflowCard
                      key={booking.id}
                      booking={booking}
                      stageIndex={stageIndex}
                      onMove={onMove}
                      onEdit={onEdit}
                    />
                  ))}

                  {stageBookings.length === 0 && (
                    <div className="rounded-lg border border-dashed border-neutral-700 px-3 py-10 text-center">

                      <p className="text-xs text-neutral-500">
                        No sessions in this stage
                      </p>

                    </div>
                  )}

                </div>

              </section>
            )
          })}

        </div>

      </div>

      <p className="text-xs text-neutral-500">
        Scroll horizontally to view all workflow stages.
        Use the navigation buttons to move sessions
        between stages.
      </p>

    </div>
  )
}
