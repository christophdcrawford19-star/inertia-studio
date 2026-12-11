
import { useState, useEffect } from 'react'
import { X, CalendarPlus, Check } from 'lucide-react'

import {
  PHOTOGRAPHY_CATEGORIES,
  BOOKING_STATUSES,
  WORKFLOW_STATUSES,
} from '../../lib/constants'

import { formatCurrency } from '../../lib/formatCurrency'

const initialForm = {
  eventName: '',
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
  'w-full rounded-lg border border-neutral-700 bg-[#202020] px-3 py-3 text-sm text-white outline-none transition-colors focus:border-neutral-400'

function Field({ label, children }) {
  return (
    <label className="block space-y-2">
      <span className="text-sm text-neutral-400">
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
  const [form, setForm] = useState({
    ...initialForm,
    date: defaultDate,
    ...(booking || {}),
  })

  const [error, setError] = useState('')

  const total = Number(form.totalPrice || 0)
  const paid = Number(form.amountPaid || 0)
  const balance = Math.max(0, total - paid)

  const progress = total > 0
    ? Math.min(100, Math.max(0, (paid / total) * 100))
    : 0

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === 'Escape') {
        onClose()
      }
    }

    document.addEventListener('keydown', handleEscape)

    return () => {
      document.removeEventListener(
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

  function handleSubmit(event) {
    event.preventDefault()

    if (!form.eventName.trim() || !form.clientName.trim()) {
      setError('Please enter the event and client names.')
      return
    }

    if (!form.date) {
      setError('Please select a booking date.')
      return
    }

    if (
      !Number.isFinite(total) ||
      !Number.isFinite(paid) ||
      total < 0 ||
      paid < 0
    ) {
      setError('Please enter valid payment amounts.')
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
      setError('Delivery cannot be before the booking date.')
      return
    }

    try {
      onSubmit({
        ...form,
        eventName: form.eventName.trim(),
        clientName: form.clientName.trim(),
        totalPrice: total,
        amountPaid: paid,
      })
    } catch (err) {
      setError(err.message || 'Unable to save booking.')
    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm">

      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-form-title"
        className="flex max-h-[90dvh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-neutral-800 bg-[#161616]"
      >

        {/* Header */}
        <div className="flex items-center justify-between border-b border-neutral-800 p-5">

          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-neutral-800 p-3">
              <CalendarPlus size={22} />
            </div>

            <div>
              <h2
                id="booking-form-title"
                className="text-xl font-semibold"
              >
                {booking ? 'Edit Booking' : 'New Booking'}
              </h2>

              <p className="mt-1 text-xs text-neutral-500">
                Manage your photography session.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking form"
            className="rounded-lg p-2 text-neutral-400 hover:bg-neutral-800"
          >
            <X size={22} />
          </button>

        </div>

        <form
          onSubmit={handleSubmit}
          className="flex min-h-0 flex-1 flex-col"
        >

          <div className="space-y-8 overflow-y-auto p-5 md:p-6">

            {/* Booking details */}
            <section className="space-y-4">

              <h3 className="font-semibold">
                Booking Details
              </h3>

              <Field label="Event / session name *">
                <input
                  autoFocus
                  required
                  name="eventName"
                  value={form.eventName}
                  onChange={handleChange}
                  placeholder="e.g. Stride 592 Sunday Run"
                  className={inputClass}
                />
              </Field>

              <div className="grid gap-4 sm:grid-cols-2">

                <Field label="Client name *">
                  <input
                    required
                    name="clientName"
                    value={form.clientName}
                    onChange={handleChange}
                    placeholder="Client name"
                    className={inputClass}
                  />
                </Field>

                <Field label="Photography category">
                  <select
                    name="category"
                    value={form.category}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {PHOTOGRAPHY_CATEGORIES.map((category) => (
                      <option key={category}>
                        {category}
                      </option>
                    ))}
                  </select>
                </Field>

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
                    placeholder="client@email.com"
                    className={inputClass}
                  />
                </Field>

              </div>

            </section>

            {/* Schedule */}
            <section className="space-y-4 border-t border-neutral-800 pt-6">

              <h3 className="font-semibold">
                Schedule
              </h3>

              <Field label="Session date *">
                <input
                  required
                  type="date"
                  name="date"
                  value={form.date}
                  onChange={handleChange}
                  className={inputClass}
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
                  placeholder="Photography location"
                  className={inputClass}
                />
              </Field>

              <Field label="Delivery deadline">
                <input
                  type="date"
                  name="deliveryDeadline"
                  min={form.date || undefined}
                  value={form.deliveryDeadline}
                  onChange={handleChange}
                  className={inputClass}
                />
              </Field>

            </section>

            {/* Payment details */}
            <section className="space-y-4 border-t border-neutral-800 pt-6">

              <h3 className="font-semibold">
                Payment Details
              </h3>

              <div className="grid gap-4 sm:grid-cols-2">

                <Field label="Total price (GYD)">
                  <input
                    required
                    type="number"
                    min="0"
                    step="1"
                    name="totalPrice"
                    value={form.totalPrice}
                    onChange={handleChange}
                    placeholder="0"
                    className={inputClass}
                  />
                </Field>

                <Field label="Amount paid (GYD)">
                  <input
                    type="number"
                    min="0"
                    step="1"
                    name="amountPaid"
                    value={form.amountPaid}
                    onChange={handleChange}
                    placeholder="0"
                    className={inputClass}
                  />
                </Field>

              </div>

              <div className="space-y-3 rounded-xl border border-neutral-800 bg-[#202020] p-4">

                <p className="text-sm text-neutral-400">
                  Outstanding balance
                </p>

                <p className={`text-2xl font-semibold ${
                  balance > 0
                    ? 'text-amber-400'
                    : 'text-emerald-400'
                }`}>
                  {formatCurrency(balance)}
                </p>

                <div className="h-2 overflow-hidden rounded-full bg-neutral-700">
                  <div
                    className="h-full rounded-full bg-emerald-400 transition-all"
                    style={{ width: `${progress}%` }}
                  />
                </div>

                <p className="text-xs text-neutral-500">
                  {Math.round(progress)}% of booking value received
                </p>

              </div>

            </section>

            {/* Status and workflow */}
            <section className="space-y-4 border-t border-neutral-800 pt-6">

              <h3 className="font-semibold">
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
                      <option key={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </Field>

                <Field label="Workflow status">
                  <select
                    name="workflowStatus"
                    value={form.workflowStatus}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    {WORKFLOW_STATUSES.map((status) => (
                      <option key={status}>
                        {status}
                      </option>
                    ))}
                  </select>
                </Field>

              </div>

              <Field label="Additional notes">
                <textarea
                  name="notes"
                  value={form.notes}
                  onChange={handleChange}
                  rows={4}
                  placeholder="Special requests, shot lists, client requirements..."
                  className={inputClass}
                />
              </Field>

            </section>

            {error && (
              <p
                role="alert"
                className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400"
              >
                {error}
              </p>
            )}

          </div>

          {/* Footer */}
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
              <Check size={18} />

              {booking ? 'Save Changes' : 'Create Booking'}
            </button>

          </div>

        </form>

      </div>

    </div>
  )
}
