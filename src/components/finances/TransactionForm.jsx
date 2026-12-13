
import { useState } from 'react'

import Modal, { Field, inputClass } from '../ui/Modal'

import {
  INCOME_CATEGORIES,
  EXPENSE_CATEGORIES,
  PAYMENT_METHODS,
} from '../../lib/constants'

import { getTodayKey } from '../../lib/dashboardAnalytics'

export default function TransactionForm({
  onClose,
  onSubmit,
  transaction = null,
  bookings = [],
  defaultType = 'income',
}) {
  const [form, setForm] = useState({
    type: defaultType,
    title: '',
    category: defaultType === 'income'
      ? INCOME_CATEGORIES[0]
      : EXPENSE_CATEGORIES[0],
    amount: '',
    date: getTodayKey(),
    method: PAYMENT_METHODS[0],
    bookingId: '',
    notes: '',
    ...(transaction || {}),
  })

  const [error, setError] = useState('')

  const categories = form.type === 'income'
    ? INCOME_CATEGORIES
    : EXPENSE_CATEGORIES

  function update(name, value) {
    setForm((current) => ({ ...current, [name]: value }))
  }

  function changeType(type) {
    setForm((current) => ({
      ...current,
      type,
      category: type === 'income'
        ? INCOME_CATEGORIES[0]
        : EXPENSE_CATEGORIES[0],
      bookingId: type === 'income' ? current.bookingId : '',
    }))
  }

  function handleSubmit(event) {
    event.preventDefault()

    if (!form.title.trim()) return setError('Add a short title.')
    if (!(Number(form.amount) > 0)) return setError('Enter an amount greater than zero.')
    if (!form.date) return setError('Choose a date.')

    onSubmit({ ...form, title: form.title.trim() })
  }

  return (
    <Modal
      title={transaction ? 'Edit transaction' : 'New transaction'}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">

        <div className="grid grid-cols-2 gap-2 rounded-lg bg-[#202020] p-1">
          {['income', 'expense'].map((type) => (
            <button
              key={type}
              type="button"
              onClick={() => changeType(type)}
              className={`rounded-md py-2 text-sm font-medium capitalize transition-colors ${
                form.type === type
                  ? type === 'income'
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : 'bg-red-500/15 text-red-300'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {type}
            </button>
          ))}
        </div>

        <Field label="Title">
          <input
            value={form.title}
            onChange={(e) => update('title', e.target.value)}
            placeholder={
              form.type === 'income'
                ? 'e.g. Stride 592 payment'
                : 'e.g. Adobe subscription'
            }
            className={inputClass}
            autoFocus
          />
        </Field>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Amount (GYD)">
            <input
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={form.amount}
              onChange={(e) => update('amount', e.target.value)}
              className={inputClass}
            />
          </Field>

          <Field label="Date">
            <input
              type="date"
              value={form.date}
              onChange={(e) => update('date', e.target.value)}
              className={inputClass}
            />
          </Field>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <Field label="Category">
            <select
              value={form.category}
              onChange={(e) => update('category', e.target.value)}
              className={inputClass}
            >
              {categories.map((category) => (
                <option key={category}>{category}</option>
              ))}
            </select>
          </Field>

          <Field label="Method">
            <select
              value={form.method}
              onChange={(e) => update('method', e.target.value)}
              className={inputClass}
            >
              {PAYMENT_METHODS.map((method) => (
                <option key={method}>{method}</option>
              ))}
            </select>
          </Field>
        </div>

        {form.type === 'income' && bookings.length > 0 && (
          <Field label="Linked booking (optional)">
            <select
              value={form.bookingId}
              onChange={(e) => update('bookingId', e.target.value)}
              className={inputClass}
            >
              <option value="">None</option>
              {bookings.map((booking) => (
                <option key={booking.id} value={booking.id}>
                  {booking.eventName || booking.clientName}
                  {booking.date ? ` · ${booking.date}` : ''}
                </option>
              ))}
            </select>
          </Field>
        )}

        <Field label="Notes (optional)">
          <textarea
            rows={2}
            value={form.notes}
            onChange={(e) => update('notes', e.target.value)}
            className={inputClass}
          />
        </Field>

        {error && (
          <p role="alert" className="text-sm text-red-400">{error}</p>
        )}

        <div className="flex gap-3 pt-1">
          <button
            type="button"
            onClick={onClose}
            className="flex-1 rounded-lg border border-neutral-700 py-3 text-sm text-neutral-300 hover:bg-neutral-800"
          >
            Cancel
          </button>

          <button
            type="submit"
            className="flex-1 rounded-lg bg-white py-3 text-sm font-medium text-black hover:bg-neutral-200"
          >
            {transaction ? 'Save changes' : 'Add transaction'}
          </button>
        </div>

      </form>
    </Modal>
  )
}
