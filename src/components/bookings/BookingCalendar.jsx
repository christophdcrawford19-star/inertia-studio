
import { useState } from 'react'

import {
  ChevronLeft,
  ChevronRight,
  CalendarDays,
  Camera,
  PackageCheck,
  Pencil,
} from 'lucide-react'

const weekdays = [
  'Mon', 'Tue', 'Wed', 'Thu',
  'Fri', 'Sat', 'Sun',
]

const eventStyles = {
  Pending: 'bg-amber-500/15 text-amber-400',
  Confirmed: 'bg-emerald-500/15 text-emerald-400',
  Completed: 'bg-neutral-700 text-neutral-300',
  Delivery: 'bg-blue-500/15 text-blue-400',
}

function dateKey(date) {
  const year = date.getFullYear()

  const month = String(
    date.getMonth() + 1
  ).padStart(2, '0')

  const day = String(
    date.getDate()
  ).padStart(2, '0')

  return `${year}-${month}-${day}`
}

function formatTime(time) {
  if (!time) return 'Time not specified'

  const [hours, minutes] = time.split(':')
  const hour = Number(hours)

  return `${hour % 12 || 12}:${minutes} ${
    hour >= 12 ? 'PM' : 'AM'
  }`
}

export default function BookingCalendar({
  bookings,
  onEdit,
  onCreate,
}) {
  const [currentMonth, setCurrentMonth] = useState(
    () => new Date()
  )

  const [selectedDate, setSelectedDate] = useState(
    () => dateKey(new Date())
  )

  const year = currentMonth.getFullYear()
  const month = currentMonth.getMonth()

  const firstDay = new Date(year, month, 1)

  const offset = (firstDay.getDay() + 6) % 7

  const daysInMonth = new Date(
    year, month + 1, 0
  ).getDate()

  const totalCells =
    Math.ceil((offset + daysInMonth) / 7) * 7

  const calendarDays = Array.from(
    { length: totalCells },
    (_, index) =>
      new Date(year, month, index - offset + 1)
  )

  const today = dateKey(new Date())

  // Convert bookings into calendar events
  const events = bookings
    .filter((booking) => booking.status !== 'Cancelled')
    .flatMap((booking) => {

      const items = []

      if (booking.date) {
        items.push({
          id: `${booking.id}-session`,
          date: booking.date,
          title: booking.eventName,
          type: booking.status,
          booking,
          isDelivery: false,
        })
      }

      if (
        booking.deliveryDeadline &&
        booking.workflowStatus !== 'Delivered'
      ) {
        items.push({
          id: `${booking.id}-delivery`,
          date: booking.deliveryDeadline,
          title: `Due: ${booking.eventName}`,
          type: 'Delivery',
          booking,
          isDelivery: true,
        })
      }

      return items
    })

  const selectedEvents = events
    .filter((event) => event.date === selectedDate)
    .sort((a, b) =>
      Number(a.isDelivery) - Number(b.isDelivery) ||
      (a.booking.startTime || '').localeCompare(
        b.booking.startTime || ''
      )
    )

  function changeMonth(direction) {
    const next = new Date(
      year, month + direction, 1
    )

    setCurrentMonth(next)
    setSelectedDate(dateKey(next))
  }

  function goToToday() {
    const now = new Date()

    setCurrentMonth(now)
    setSelectedDate(dateKey(now))
  }

  function selectDay(day) {
    setSelectedDate(dateKey(day))

    if (day.getMonth() !== month) {
      setCurrentMonth(
        new Date(
          day.getFullYear(),
          day.getMonth(),
          1
        )
      )
    }
  }

  return (
    <div className="space-y-5">

      {/* Calendar container */}
      <section className="rounded-xl border border-neutral-800 bg-[#161616] p-3 md:p-5">

        {/* Calendar heading */}
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">

          <h2 className="text-lg font-semibold md:text-xl">
            {currentMonth.toLocaleDateString('en-GB', {
              month: 'long',
              year: 'numeric',
            })}
          </h2>

          <div className="flex items-center gap-2">

            <button
              onClick={() => changeMonth(-1)}
              aria-label="Previous month"
              className="rounded-lg border border-neutral-700 p-2 hover:bg-neutral-800"
            >
              <ChevronLeft size={18} />
            </button>

            <button
              onClick={goToToday}
              className="rounded-lg border border-neutral-700 px-3 py-2 text-xs hover:bg-neutral-800"
            >
              Today
            </button>

            <button
              onClick={() => changeMonth(1)}
              aria-label="Next month"
              className="rounded-lg border border-neutral-700 p-2 hover:bg-neutral-800"
            >
              <ChevronRight size={18} />
            </button>

          </div>

        </div>

        {/* Weekday headings */}
        <div className="mb-2 grid grid-cols-7 gap-1">

          {weekdays.map((day) => (
            <div
              key={day}
              className="py-2 text-center text-xs font-medium text-neutral-500"
            >
              {day}
            </div>
          ))}

        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7 gap-1">

          {calendarDays.map((day) => {

            const key = dateKey(day)

            const dayEvents = events.filter(
              (event) => event.date === key
            )

            const isToday = key === today

            const isSelected = key === selectedDate

            const isCurrentMonth =
              day.getMonth() === month

            return (
              <button
                key={key}
                onClick={() => selectDay(day)}
                aria-label={`${key}, ${dayEvents.length} events`}
                aria-pressed={isSelected}
                className={`min-h-16 min-w-0 rounded-md border p-1 text-left transition-colors sm:min-h-24 md:min-h-28 md:p-2 ${
                  isSelected
                    ? 'border-neutral-400 bg-neutral-800'
                    : 'border-neutral-800 hover:bg-neutral-800/50'
                }`}
              >

                <span className={`inline-flex h-6 w-6 items-center justify-center rounded-full text-xs ${
                  isToday
                    ? 'bg-white font-semibold text-black'
                    : isCurrentMonth
                      ? 'text-neutral-300'
                      : 'text-neutral-600'
                }`}>
                  {day.getDate()}
                </span>

                {/* Desktop event labels */}
                <div className="mt-1 hidden space-y-1 sm:block">

                  {dayEvents.slice(0, 2).map((event) => (
                    <div
                      key={event.id}
                      className={`truncate rounded px-1.5 py-1 text-[10px] ${
                        eventStyles[event.type] ||
                        'bg-neutral-800 text-neutral-400'
                      }`}
                    >
                      {event.title}
                    </div>
                  ))}

                  {dayEvents.length > 2 && (
                    <p className="text-[10px] text-neutral-500">
                      +{dayEvents.length - 2} more
                    </p>
                  )}

                </div>

                {/* Mobile event indicators */}
                <div className="mt-2 flex flex-wrap gap-1 sm:hidden">

                  {dayEvents.slice(0, 4).map((event) => (
                    <span
                      key={event.id}
                      className={`h-1.5 w-1.5 rounded-full ${
                        event.type === 'Delivery'
                          ? 'bg-blue-400'
                          : event.type === 'Confirmed'
                            ? 'bg-emerald-400'
                            : event.type === 'Pending'
                              ? 'bg-amber-400'
                              : 'bg-neutral-400'
                      }`}
                    />
                  ))}

                </div>

              </button>
            )
          })}

        </div>

        {/* Calendar legend */}
        <div className="mt-5 flex flex-wrap gap-4 text-xs text-neutral-400">

          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-emerald-400" />
            Confirmed
          </span>

          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-amber-400" />
            Pending
          </span>

          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-neutral-400" />
            Completed
          </span>

          <span className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-blue-400" />
            Delivery deadline
          </span>

        </div>

      </section>

      {/* Selected day schedule */}
      <section className="rounded-xl border border-neutral-800 bg-[#161616] p-5">

        <div className="flex flex-wrap items-center justify-between gap-3">

          <div>
            <h2 className="font-semibold">
              {new Date(
                `${selectedDate}T00:00:00`
              ).toLocaleDateString('en-GB', {
                weekday: 'long',
                day: 'numeric',
                month: 'long',
                year: 'numeric',
              })}
            </h2>

            <p className="mt-1 text-xs text-neutral-500">
              {selectedEvents.length} scheduled items
            </p>
          </div>

          <button
            onClick={() => onCreate(selectedDate)}
            className="rounded-lg border border-neutral-700 px-3 py-2 text-xs hover:bg-neutral-800"
          >
            + Add Booking
          </button>

        </div>

        {selectedEvents.length === 0 ? (

          <div className="py-10 text-center">

            <CalendarDays
              size={32}
              className="mx-auto mb-3 text-neutral-600"
            />

            <p className="text-sm text-neutral-500">
              No sessions or deliveries scheduled.
            </p>

          </div>

        ) : (

          <div className="mt-5 divide-y divide-neutral-800">

            {selectedEvents.map((event) => {

              const Icon = event.isDelivery
                ? PackageCheck
                : Camera

              return (
                <div
                  key={event.id}
                  className="flex items-center gap-3 py-4"
                >

                  <div className={`rounded-lg p-3 ${
                    eventStyles[event.type] ||
                    'bg-neutral-800 text-neutral-400'
                  }`}>
                    <Icon size={20} />
                  </div>

                  <div className="min-w-0 flex-1">

                    <h3 className="break-words text-sm font-medium">
                      {event.title}
                    </h3>

                    <p className="mt-1 text-xs text-neutral-400">
                      {event.isDelivery
                        ? 'Delivery deadline'
                        : formatTime(event.booking.startTime)}
                    </p>

                    <p className="mt-1 text-xs text-neutral-500">
                      {event.booking.clientName}
                    </p>

                  </div>

                  <button
                    onClick={() => onEdit(event.booking)}
                    aria-label={`Edit ${event.title}`}
                    className="rounded-lg border border-neutral-700 p-2 hover:bg-neutral-800"
                  >
                    <Pencil size={16} />
                  </button>

                </div>
              )
            })}

          </div>

        )}

      </section>

    </div>
  )
}
