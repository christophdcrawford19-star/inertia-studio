
import { useState } from 'react'

import {
  Plus,
  CalendarDays,
  CalendarCheck,
  Clock,
  CheckCircle,
  Search,
  LayoutGrid,
  Columns3,
} from 'lucide-react'

import { useSearchParams } from 'react-router-dom'

import useBookings from '../hooks/useBookings'
import BookingForm from '../components/bookings/BookingForm'
import BookingCard from '../components/bookings/BookingCard'
import BookingCalendar from '../components/bookings/BookingCalendar'
import BookingWorkflow from '../components/bookings/BookingWorkflow'

import {
  BOOKING_STATUSES,
  PHOTOGRAPHY_CATEGORIES,
  WORKFLOW_STATUSES,
} from '../lib/constants'

const filterClass =
  'min-w-0 rounded-lg border border-neutral-800 bg-[#161616] px-3 py-3 text-sm text-neutral-300 outline-none focus:border-neutral-500'

function SummaryCard({ title, value, icon: Icon }) {
  return (
    <div className="rounded-xl border border-neutral-800 bg-[#161616] p-4 md:p-5">

      <div className="flex items-center justify-between gap-2">

        <p className="text-xs text-neutral-400 sm:text-sm">
          {title}
        </p>

        <Icon
          size={18}
          className="shrink-0 text-neutral-500"
        />

      </div>

      <p className="mt-3 text-2xl font-semibold">
        {value}
      </p>

    </div>
  )
}

export default function Bookings() {

  const {
    bookings,
    addBooking,
    editBooking,
    removeBooking,
  } = useBookings()

  const [searchParams, setSearchParams] =
    useSearchParams()

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [sortOrder, setSortOrder] = useState('newest')
  const [editingBooking, setEditingBooking] = useState(null)
  const [error, setError] = useState('')

  const requestedView = searchParams.get('view')

const view = ['cards', 'calendar', 'workflow']
  .includes(requestedView)
    ? requestedView
    : 'cards'

function setView(nextView) {
  setSearchParams((previous) => {
    const params = new URLSearchParams(previous)

    params.set('view', nextView)

    return params
  })
}
  const [defaultDate, setDefaultDate] = useState('')

  const showForm =
    searchParams.get('action') === 'new' ||
    editingBooking !== null

  const stats = [
    {
      title: 'Total Bookings',
      value: bookings.length,
      icon: CalendarDays,
    },
    {
      title: 'Confirmed',
      value: bookings.filter(
        (b) => b.status === 'Confirmed'
      ).length,
      icon: CalendarCheck,
    },
    {
      title: 'Pending',
      value: bookings.filter(
        (b) => b.status === 'Pending'
      ).length,
      icon: Clock,
    },
    {
      title: 'Completed',
      value: bookings.filter(
        (b) => b.status === 'Completed'
      ).length,
      icon: CheckCircle,
    },
  ]

  const views = [
    {
      id: 'cards',
      label: 'Cards',
      icon: LayoutGrid,
    },
    {
      id: 'calendar',
      label: 'Calendar',
      icon: CalendarDays,
    },
    {
      id: 'workflow',
      label: 'Workflow',
      icon: Columns3,
    },
  ]

  const filteredBookings = bookings
    .filter((booking) => {

      const searchText = [
        booking.eventName,
        booking.clientName,
        booking.location,
        booking.category,
      ].join(' ').toLowerCase()

      const matchesSearch = searchText.includes(
        search.trim().toLowerCase()
      )

      const matchesStatus =
        statusFilter === 'All' ||
        booking.status === statusFilter

      const matchesCategory =
        categoryFilter === 'All' ||
        booking.category === categoryFilter

      return (
        matchesSearch &&
        matchesStatus &&
        matchesCategory
      )
    })
    .sort((a, b) => {

      if (sortOrder === 'upcoming') {
        return (a.date || '').localeCompare(
          b.date || ''
        )
      }

      if (sortOrder === 'highest') {
        return Number(b.totalPrice || 0) -
          Number(a.totalPrice || 0)
      }

      if (sortOrder === 'oldest') {
        return (a.createdAt || '').localeCompare(
          b.createdAt || ''
        )
      }

      return (b.createdAt || '').localeCompare(
        a.createdAt || ''
      )
    })

 function openForm(date = '') {
  setEditingBooking(null)
  setDefaultDate(date)

  setSearchParams((previous) => {
    const params = new URLSearchParams(previous)

    params.set('action', 'new')

    return params
  })
}

function closeForm() {
  setEditingBooking(null)
  setDefaultDate('')

  setSearchParams((previous) => {
    const params = new URLSearchParams(previous)

    params.delete('action')

    return params
  }, { replace: true })
}

  function handleEdit(booking) {
    setEditingBooking(booking)
  }

  function handleSave(data) {
    if (editingBooking) {
      editBooking(editingBooking.id, data)
    } else {
      addBooking(data)
    }

    closeForm()
  }

  function handleWorkflowChange(id, nextStage) {

    if (!WORKFLOW_STATUSES.includes(nextStage)) {
      return
    }

    const booking = bookings.find(
      (item) => item.id === id
    )

    if (!booking || booking.status === 'Cancelled') {
      return
    }

    try {
      editBooking(id, {
        workflowStatus: nextStage,
      })

      setError('')

    } catch (err) {

      setError(
        err.message || 'Unable to update workflow.'
      )
    }
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      'Are you sure you want to delete this booking? This cannot be undone.'
    )

    if (!confirmed) return

    try {
      removeBooking(id)
      setError('')
    } catch (err) {
      setError(err.message || 'Unable to delete booking.')
    }
  }

  function resetFilters() {
    setSearch('')
    setStatusFilter('All')
    setCategoryFilter('All')
    setSortOrder('newest')
  }

  return (
    <div className="min-w-0 space-y-6">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-semibold tracking-tight">
            Bookings
          </h1>

          <p className="mt-2 text-sm text-neutral-400">
            Manage your photography sessions.
          </p>

        </div>

        <button
          onClick={() => openForm()}
          className="flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-black hover:bg-neutral-200"
        >
          <Plus size={18} />
          New Booking
        </button>

      </div>

      {/* Summary statistics */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">

        {stats.map((stat) => (
          <SummaryCard key={stat.title} {...stat} />
        ))}

      </div>

      {/* View switcher */}
      <div className="flex flex-wrap items-center gap-2">

        {views.map((item) => {

          const Icon = item.icon

          return (
            <button
              key={item.id}
              onClick={() => setView(item.id)}
              aria-pressed={view === item.id}
              className={`flex items-center gap-2 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors sm:px-4 ${
                view === item.id
                  ? 'bg-white text-black'
                  : 'border border-neutral-800 text-neutral-400 hover:bg-neutral-800'
              }`}
            >

              <Icon size={17} />

              {item.label}

            </button>
          )
        })}

      </div>

      {/* Search and filters */}
      <div className="space-y-3 rounded-xl border border-neutral-800 bg-[#161616] p-4">

        <div className="relative">

          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
          />

          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            aria-label="Search bookings"
            placeholder="Search event, client or location..."
            className="w-full rounded-lg border border-neutral-800 bg-[#202020] py-3 pl-10 pr-4 text-sm outline-none focus:border-neutral-500"
          />

        </div>

        <div className={`grid gap-3 ${
          view === 'cards'
            ? 'sm:grid-cols-3'
            : 'sm:grid-cols-2'
        }`}>

          <select
            aria-label="Filter by booking status"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className={filterClass}
          >

            <option value="All">All statuses</option>

            {BOOKING_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}

          </select>

          <select
            aria-label="Filter by photography category"
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className={filterClass}
          >

            <option value="All">All categories</option>

            {PHOTOGRAPHY_CATEGORIES.map((category) => (
              <option key={category} value={category}>
                {category}
              </option>
            ))}

          </select>

          {view === 'cards' && (
            <select
              aria-label="Sort bookings"
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className={filterClass}
            >

              <option value="newest">Recently added</option>
              <option value="oldest">Oldest added</option>
              <option value="upcoming">Session date</option>
              <option value="highest">Highest value</option>

            </select>
          )}

        </div>

      </div>

      {/* Results count */}
      <div className="flex items-center justify-between gap-3">

        <p className="text-sm text-neutral-500">
          Showing {
            view === 'cards'
              ? filteredBookings.length
              : filteredBookings.filter(
                  (b) => b.status !== 'Cancelled'
                ).length
          } of {bookings.length} bookings
        </p>

        <button
          onClick={resetFilters}
          className="text-xs text-neutral-400 hover:text-white"
        >
          Reset filters
        </button>

      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400"
        >
          {error}
        </p>
      )}

      {/* Workflow view */}
      {view === 'workflow' && (
        <BookingWorkflow
          bookings={filteredBookings}
          onMove={handleWorkflowChange}
          onEdit={handleEdit}
        />
      )}

      {/* Calendar view */}
      {view === 'calendar' && (
        <BookingCalendar
          bookings={filteredBookings}
          onEdit={handleEdit}
          onCreate={openForm}
        />
      )}

      {/* Card view */}
      {view === 'cards' && (
        <>

          {bookings.length === 0 && (
            <div className="flex flex-col items-center rounded-xl border border-dashed border-neutral-800 bg-[#161616] px-6 py-16 text-center">

              <CalendarDays
                size={40}
                strokeWidth={1.5}
                className="mb-4 text-neutral-500"
              />

              <h2 className="text-lg font-semibold">
                No bookings yet
              </h2>

              <p className="mt-2 text-sm text-neutral-500">
                Create your first photography session.
              </p>

              <button
                onClick={() => openForm()}
                className="mt-6 rounded-lg bg-white px-4 py-3 text-sm font-medium text-black"
              >
                Create Booking
              </button>

            </div>
          )}

          {bookings.length > 0 &&
            filteredBookings.length === 0 && (

              <div className="rounded-xl border border-neutral-800 bg-[#161616] p-12 text-center">

                <Search
                  size={32}
                  className="mx-auto mb-4 text-neutral-500"
                />

                <h2 className="font-semibold">
                  No matching bookings
                </h2>

                <p className="mt-2 text-sm text-neutral-500">
                  Try changing your search or filters.
                </p>

                <button
                  onClick={resetFilters}
                  className="mt-4 text-sm text-neutral-300 underline"
                >
                  Clear filters
                </button>

              </div>
          )}

          <div className="grid gap-4 lg:grid-cols-2">

            {filteredBookings.map((booking) => (
              <BookingCard
                key={booking.id}
                booking={booking}
                onEdit={handleEdit}
                onDelete={handleDelete}
              />
            ))}

          </div>

        </>
      )}

      {/* Create and edit booking modal */}
      {showForm && (
        <BookingForm
          key={editingBooking?.id || 'new'}
          booking={editingBooking}
          defaultDate={defaultDate}
          onClose={closeForm}
          onSubmit={handleSave}
        />
      )}

    </div>
  )
}
