
import { useState, useEffect } from 'react'

import {
  X,
  CalendarPlus,
  Check,
} from 'lucide-react'

import {
  PHOTOGRAPHY_CATEGORIES,
  BOOKING_STATUSES,
  WORKFLOW_STATUSES,
  CLIENT_TYPES,
} from '../../lib/constants'

import { formatCurrency } from '../../lib/formatCurrency'
import useClients from '../../hooks/useClients'
import ClientSelector from './ClientSelector'

const initialForm = {
  eventName: '',
  clientId: '',
  clientName: '',
  phone: '',
  email: '',
  category: 'Event',
  date: '',
  startTime: '',
  endTime: '',
  location: '',
  totalPrice: '',
  amountPaid: '',
  status: 'Pending',
  workflowStatus: 'Scheduled',
  deliveryDeadline: '',
  notes: '',
}

const inputClass =
  'w-full rounded-lg border border-neutral-700 bg-[#202020] px-3 py-3 text-sm text-white outline-none placeholder:text-neutral-600 focus:border-neutral-400'

function Field({ label, children }) {
  return (
    <label className="block space-y-2">

      <span className="text-xs font-medium text-neutral-400">
        {label}
      </span>

      {children}

    </label>
  )
}

export default function BookingForm({
  onClose,
  onSubmit,
  booking = null,
  defaultDate = '',
}) {

  const {
    clients,
    addClient,
    removeClient,
  } = useClients()

  const [form, setForm] = useState({
    ...initialForm,
    date: defaultDate,
    ...(booking || {}),
    clientId: booking?.clientId || '',
  })

  const [saveToCRM, setSaveToCRM] = useState(false)

  const [newClientType, setNewClientType] =
    useState('Individual')

  const [error, setError] = useState('')

  const total = Number(form.totalPrice || 0)
  const paid = Number(form.amountPaid || 0)

  const balance = Math.max(0, total - paid)

  const progress = total > 0
    ? Math.min(100, Math.max(0, paid / total * 100))
    : 0

  const selectedClient = clients.find(
    (client) => client.id === form.clientId
  )

  useEffect(() => {

    function handleEscape(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    window.addEventListener(
      'keydown',
      handleEscape
    )

    return () => {
      window.removeEventListener(
        'keydown',
        handleEscape
      )
    }

  }, [onClose])

  function handleChange(event) {

    const { name, value } = event.target

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }))

    setError('')
  }

  function handleClientSelect(clientId) {

    const client = clients.find(
      (item) => item.id === clientId
    )

    if (client) {

      setForm((previous) => ({
        ...previous,
        clientId: client.id,
        clientName: client.name,
        phone: client.phone || '',
        email: client.email || '',
      }))

      setSaveToCRM(false)

    } else {

      setForm((previous) => ({
        ...previous,
        clientId: '',
      }))

    }

    setError('')
  }

  function handleSubmit(event) {

    event.preventDefault()

    if (!form.eventName.trim()) {
      setError('Event name is required.')
      return
    }

    if (!form.clientName.trim()) {
      setError('Client name is required.')
      return
    }

    if (!form.date) {
      setError('Session date is required.')
      return
    }

    if (form.clientId && !selectedClient) {
      setError('Please select a valid client profile.')
      return
    }

    if (
      !Number.isFinite(total) ||
      !Number.isFinite(paid) ||
      total < 0 ||
      paid < 0
    ) {
      setError('Payment amounts must be valid and non-negative.')
      return
    }

    if (paid > total) {
      setError('Amount paid cannot exceed the total price.')
      return
    }

    if (
      form.deliveryDeadline &&
      form.deliveryDeadline < form.date
    ) {
      setError(
        'Delivery deadline cannot be before the session date.'
      )
      return
    }

    let createdClientId = null

    try {

      let clientId = form.clientId || ''

      // Create a new CRM profile if requested.

      if (!clientId && saveToCRM) {

        const newClient = addClient({
          name: form.clientName.trim(),
          type: newClientType,
          phone: form.phone.trim(),
          email: form.email.trim().toLowerCase(),
          status: 'Active',
        })

        clientId = newClient.id
        createdClientId = newClient.id

      }

      // Save the booking and its client association.

      onSubmit({
        ...form,
        clientId,
        eventName: form.eventName.trim(),
        clientName: form.clientName.trim(),
        phone: form.phone.trim(),
        email: form.email.trim().toLowerCase(),
        totalPrice: total,
        amountPaid: paid,
      })

    } catch (err) {

      // Attempt to remove a newly created client
      // if saving the booking fails.

      if (createdClientId) {

        try {

          removeClient(createdClientId)

        } catch {

          setError(
            'Unable to complete the booking. Check the Clients and Bookings pages before retrying.'
          )

          return

        }

      }

      setError(
        err.message || 'Unable to save booking.'
      )

    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm">

      <form
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-form-title"
        className="flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-neutral-700 bg-[#161616]"
      >

        {/* Modal header */}

        <div className="flex items-start justify-between gap-4 border-b border-neutral-800 p-5">

          <div>

            <h2
              id="booking-form-title"
              className="text-xl font-semibold"
            >
              {booking ? 'Edit Booking' : 'New Booking'}
            </h2>

            <p className="mt-1 text-sm text-neutral-500">

              {booking
                ? 'Update your photography session.'
                : 'Schedule a photography session.'
              }

            </p>

          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking form"
            className="rounded-lg p-2 text-neutral-400 hover:bg-neutral-800 hover:text-white"
          >

            <X size={20} />

          </button>

        </div>

        {/* Form body */}

        <div className="flex-1 space-y-6 overflow-y-auto p-5">

          {/* Booking details */}

          <section className="space-y-4">

            <h3 className="text-sm font-semibold">
              Booking Details
            </h3>

            <Field label="Event name *">

              <input
                name="eventName"
                value={form.eventName}
                onChange={handleChange}
                placeholder="e.g. Sunday Morning Run"
                className={inputClass}
                required
                autoFocus
              />

            </Field>

            <Field label="Photography category">

              <select
                name="category"
                value={form.category}
                onChange={handleChange}
                className={inputClass}
              >

                {PHOTOGRAPHY_CATEGORIES.map(
                  (category) => (

                    <option
                      key={category}
                      value={category}
                    >
                      {category}
                    </option>

                  )
                )}

              </select>

            </Field>

          </section>

          {/* Client relationship management */}

          <section className="space-y-4 border-t border-neutral-800 pt-5">

            <h3 className="text-sm font-semibold">
              Client Information
            </h3>

            <ClientSelector
              clients={clients}
              clientId={form.clientId}
              onSelect={handleClientSelect}
            />

            <Field label="Client name *">

              <input
                name="clientName"
                value={form.clientName}
                onChange={handleChange}
                placeholder="Client or organisation name"
                className={inputClass}
                readOnly={Boolean(selectedClient)}
                required
              />

            </Field>

            <div className="grid gap-4 sm:grid-cols-2">

              <Field label="Phone number">

                <input
                  type="tel"
                  name="phone"
                  value={form.phone}
                  onChange={handleChange}
                  placeholder="+592"
                  className={inputClass}
                />

              </Field>

              <Field label="Email address">

                <input
                  type="email"
                  name="email"
                  value={form.email}
                  onChange={handleChange}
                  placeholder="client@example.com"
                  className={inputClass}
                />

              </Field>

            </div>

            {selectedClient && (

              <p className="text-xs text-neutral-500">

                Contact changes made here apply to this
                booking only. Edit the CRM profile to
                update permanent client information.

              </p>

            )}

            {!form.clientId && (

              <div className="space-y-3 rounded-lg border border-neutral-800 bg-neutral-800/30 p-4">

                <label className="flex cursor-pointer items-start gap-3">

                  <input
                    type="checkbox"
                    checked={saveToCRM}
                    onChange={(event) =>
                      setSaveToCRM(event.target.checked)
                    }
                    className="mt-1 h-4 w-4 accent-white"
                  />

                  <div>

                    <p className="text-sm font-medium">
                      Save client to CRM
                    </p>

                    <p className="mt-1 text-xs text-neutral-500">
                      Create a permanent client profile
                      for future bookings.
                    </p>

                  </div>

                </label>

                {saveToCRM && (

                  <Field label="Client type">

                    <select
                      value={newClientType}
                      onChange={(event) =>
                        setNewClientType(event.target.value)
                      }
                      className={inputClass}
                    >

                      {CLIENT_TYPES.map((type) => (

                        <option
                          key={type}
                          value={type}
                        >
                          {type}
                        </option>

                      ))}

                    </select>

                  </Field>

                )}

              </div>

            )}

          </section>

          {/* Schedule */}

          <section className="space-y-4 border-t border-neutral-800 pt-5">

            <h3 className="text-sm font-semibold">
              Schedule
            </h3>

            <Field label="Session date *">

              <input
                type="date"
                name="date"
                value={form.date}
                onChange={handleChange}
                className={inputClass}
                required
              />

            </Field>

            <div className="grid gap-4 sm:grid-cols-2">

              <Field label="Start time">

                <input
                  type="time"
                  name="startTime"
                  value={form.startTime}
                  onChange={handleChange}
                  className={inputClass}
                />

              </Field>

              <Field label="End time">

                <input
                  type="time"
                  name="endTime"
                  value={form.endTime}
                  onChange={handleChange}
                  className={inputClass}
                />

              </Field>

            </div>

            <Field label="Location">

              <input
                name="location"
                value={form.location}
                onChange={handleChange}
                placeholder="Session location"
                className={inputClass}
              />

            </Field>

            <Field label="Delivery deadline">

              <input
                type="date"
                name="deliveryDeadline"
                value={form.deliveryDeadline}
                onChange={handleChange}
                min={form.date || undefined}
                className={inputClass}
              />

            </Field>

          </section>

          {/* Payment information */}

          <section className="space-y-4 border-t border-neutral-800 pt-5">

            <h3 className="text-sm font-semibold">
              Payment Details
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">

              <Field label="Total price (GYD) *">

                <input
                  type="number"
                  name="totalPrice"
                  min="0"
                  step="1"
                  value={form.totalPrice}
                  onChange={handleChange}
                  placeholder="25000"
                  className={inputClass}
                  required
                />

              </Field>

              <Field label="Amount paid (GYD)">

                <input
                  type="number"
                  name="amountPaid"
                  min="0"
                  step="1"
                  value={form.amountPaid}
                  onChange={handleChange}
                  placeholder="10000"
                  className={inputClass}
                />

              </Field>

            </div>

            <div className="rounded-xl bg-neutral-800/60 p-4">

              <p className="text-xs text-neutral-400">
                Outstanding Balance
              </p>

              <p className={`mt-2 text-2xl font-semibold ${
                balance > 0
                  ? 'text-amber-400'
                  : 'text-emerald-400'
              }`}>

                {formatCurrency(balance)}

              </p>

              <div className="mt-4 h-2 overflow-hidden rounded-full bg-neutral-700">

                <div
                  className="h-full rounded-full bg-emerald-400 transition-all"
                  style={{
                    width: `${progress}%`,
                  }}
                />

              </div>

              <p className="mt-2 text-xs text-neutral-500">
                {Math.round(progress)}% paid
              </p>

            </div>

          </section>

          {/* Status and production workflow */}

          <section className="space-y-4 border-t border-neutral-800 pt-5">

            <h3 className="text-sm font-semibold">
              Status & Workflow
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">

              <Field label="Booking status">

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className={inputClass}
                >

                  {BOOKING_STATUSES.map((status) => (

                    <option
                      key={status}
                      value={status}
                    >
                      {status}
                    </option>

                  ))}

                </select>

              </Field>

              <Field label="Production workflow">

                <select
                  name="workflowStatus"
                  value={form.workflowStatus}
                  onChange={handleChange}
                  className={inputClass}
                >

                  {WORKFLOW_STATUSES.map((status) => (

                    <option
                      key={status}
                      value={status}
                    >
                      {status}
                    </option>

                  ))}

                </select>

              </Field>

            </div>

            <Field label="Booking notes">

              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={4}
                placeholder="Special requirements, shot lists, agreements..."
                className={`${inputClass} resize-y`}
              />

            </Field>

          </section>

          {/* Error message */}

          {error && (

            <p
              role="alert"
              className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400"
            >
              {error}
            </p>

          )}

        </div>

        {/* Modal footer */}

        <div className="flex justify-end gap-3 border-t border-neutral-800 p-5">

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-neutral-700 px-4 py-3 text-sm hover:bg-neutral-800"
          >

            Cancel

          </button>

          <button
            type="submit"
            className="flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-black hover:bg-neutral-200"
          >

            {booking
              ? <Check size={17} />
              : <CalendarPlus size={17} />
            }

            {booking
              ? 'Save Changes'
              : 'Create Booking'
            }

          </button>

        </div>

      </form>

    </div>
  )
}
