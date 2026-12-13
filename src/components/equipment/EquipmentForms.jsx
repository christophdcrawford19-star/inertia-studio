
import { useState } from 'react'

import Modal, { Field, inputClass } from '../ui/Modal'

import { getTodayKey } from '../../lib/dashboardAnalytics'
import { formatCurrency } from '../../lib/formatCurrency'

function Actions({ onClose, label }) {
  return (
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
        {label}
      </button>
    </div>
  )
}

export function GoalForm({ goal = null, onClose, onSubmit }) {
  const [form, setForm] = useState({
    name: goal?.name || '',
    target: goal?.target || '',
    notes: goal?.notes || '',
  })

  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!form.name.trim()) return setError('Give the goal a name.')
    if (!(Number(form.target) > 0)) return setError('Enter a target greater than zero.')

    onSubmit({ ...form, name: form.name.trim() })
  }

  return (
    <Modal title={goal ? 'Edit goal' : 'New equipment goal'} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <Field label="What are you saving for?">
          <input
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Canon RF 24-70mm f/2.8"
            className={inputClass}
            autoFocus
          />
        </Field>

        <Field label="Target price (GYD)">
          <input
            type="number"
            min="0"
            step="any"
            inputMode="decimal"
            value={form.target}
            onChange={(e) => setForm({ ...form, target: e.target.value })}
            className={inputClass}
          />
        </Field>

        <Field label="Notes (optional)">
          <textarea
            rows={2}
            value={form.notes}
            onChange={(e) => setForm({ ...form, notes: e.target.value })}
            className={inputClass}
          />
        </Field>

        {error && <p role="alert" className="text-sm text-red-400">{error}</p>}

        <Actions onClose={onClose} label={goal ? 'Save changes' : 'Add goal'} />
      </form>
    </Modal>
  )
}

export function ContributionForm({
  goal,
  defaultAmount = '',
  onClose,
  onSubmit,
}) {
  const [form, setForm] = useState({
    amount: defaultAmount,
    date: getTodayKey(),
    note: '',
  })

  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!(Number(form.amount) > 0)) return setError('Enter an amount greater than zero.')
    if (!form.date) return setError('Choose a date.')

    onSubmit(form)
  }

  return (
    <Modal title="Add savings" subtitle={goal.name} onClose={onClose}>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Amount (GYD)">
            <input
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={form.amount}
              onChange={(e) => setForm({ ...form, amount: e.target.value })}
              className={inputClass}
              autoFocus
            />
          </Field>

          <Field label="Date">
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className={inputClass}
            />
          </Field>
        </div>

        <Field label="Note (optional)">
          <input
            value={form.note}
            onChange={(e) => setForm({ ...form, note: e.target.value })}
            placeholder="e.g. Stride 592 set-aside"
            className={inputClass}
          />
        </Field>

        {error && <p role="alert" className="text-sm text-red-400">{error}</p>}

        <Actions onClose={onClose} label="Add savings" />
      </form>
    </Modal>
  )
}

export function PurchaseForm({ goal, saved, onClose, onSubmit }) {
  const [form, setForm] = useState({
    price: goal.target || '',
    date: getTodayKey(),
    logExpense: true,
  })

  const [error, setError] = useState('')

  function handleSubmit(event) {
    event.preventDefault()

    if (!(Number(form.price) > 0)) return setError('Enter the price you paid.')

    onSubmit(form)
  }

  return (
    <Modal
      title="Mark as purchased"
      subtitle={`${goal.name} · ${formatCurrency(saved)} saved`}
      onClose={onClose}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-2 gap-3">
          <Field label="Price paid (GYD)">
            <input
              type="number"
              min="0"
              step="any"
              inputMode="decimal"
              value={form.price}
              onChange={(e) => setForm({ ...form, price: e.target.value })}
              className={inputClass}
              autoFocus
            />
          </Field>

          <Field label="Date">
            <input
              type="date"
              value={form.date}
              onChange={(e) => setForm({ ...form, date: e.target.value })}
              className={inputClass}
            />
          </Field>
        </div>

        <label className="flex items-start gap-3 text-sm text-neutral-300">
          <input
            type="checkbox"
            checked={form.logExpense}
            onChange={(e) => setForm({ ...form, logExpense: e.target.checked })}
            className="mt-1"
          />
          <span>
            Record this as an Equipment expense in Finances
            <span className="block text-xs text-neutral-500">
              Leave this off if the purchase is already logged.
            </span>
          </span>
        </label>

        {error && <p role="alert" className="text-sm text-red-400">{error}</p>}

        <Actions onClose={onClose} label="Confirm purchase" />
      </form>
    </Modal>
  )
}
