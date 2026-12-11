
import { useState, useEffect } from 'react'

import {
  X,
  UserPlus,
  Check,
} from 'lucide-react'

import {
  CLIENT_TYPES,
  CLIENT_STATUSES,
  CLIENT_SOURCES,
} from '../../lib/constants'

const initialForm = {
  name: '',
  type: 'Individual',
  status: 'Active',
  contactPerson: '',
  phone: '',
  email: '',
  instagram: '',
  location: '',
  source: '',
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

export default function ClientForm({
  client = null,
  onClose,
  onSubmit,
}) {
  const [form, setForm] = useState({
    ...initialForm,
    ...(client || {}),
  })

  const [error, setError] = useState('')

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

  function handleSubmit(event) {
    event.preventDefault()

    if (!form.name.trim()) {
      setError('Client name is required.')
      return
    }

    try {

      onSubmit({
        name: form.name.trim(),
        type: form.type,
        status: form.status,
        contactPerson: form.contactPerson.trim(),
        phone: form.phone.trim(),
        email: form.email.trim().toLowerCase(),
        instagram: form.instagram.trim(),
        location: form.location.trim(),
        source: form.source,
        notes: form.notes.trim(),
      })

    } catch (err) {

      setError(
        err.message || 'Unable to save client.'
      )

    }
  }

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 backdrop-blur-sm">

      <form
        onSubmit={handleSubmit}
        role="dialog"
        aria-modal="true"
        aria-labelledby="client-form-title"
        className="flex max-h-[90dvh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl border border-neutral-700 bg-[#161616]"
      >

        {/* Modal header */}
        <div className="flex items-start justify-between gap-4 border-b border-neutral-800 p-5">

          <div>

            <h2
              id="client-form-title"
              className="text-xl font-semibold"
            >
              {client ? 'Edit Client' : 'New Client'}
            </h2>

            <p className="mt-1 text-sm text-neutral-500">
              {client
                ? 'Update your client information.'
                : 'Add a client to Inertia Studio.'}
            </p>

          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close client form"
            className="rounded-lg p-2 text-neutral-400 hover:bg-neutral-800 hover:text-white"
          >
            <X size={20} />
          </button>

        </div>

        {/* Form content */}
        <div className="flex-1 space-y-6 overflow-y-auto p-5">

          {/* Client information */}
          <section className="space-y-4">

            <h3 className="text-sm font-semibold">
              Client Information
            </h3>

            <Field label="Client / organisation name *">

              <input
                name="name"
                value={form.name}
                onChange={handleChange}
                placeholder="e.g. Stride 592"
                className={inputClass}
                required
                autoFocus
              />

            </Field>

            <div className="grid gap-4 sm:grid-cols-2">

              <Field label="Client type">

                <select
                  name="type"
                  value={form.type}
                  onChange={handleChange}
                  className={inputClass}
                >

                  {CLIENT_TYPES.map((type) => (
                    <option key={type} value={type}>
                      {type}
                    </option>
                  ))}

                </select>

              </Field>

              <Field label="Client status">

                <select
                  name="status"
                  value={form.status}
                  onChange={handleChange}
                  className={inputClass}
                >

                  {CLIENT_STATUSES.map((status) => (
                    <option key={status} value={status}>
                      {status}
                    </option>
                  ))}

                </select>

              </Field>

            </div>

            {form.type !== 'Individual' && (
              <Field label="Primary contact person">

                <input
                  name="contactPerson"
                  value={form.contactPerson}
                  onChange={handleChange}
                  placeholder="Name of primary contact"
                  className={inputClass}
                />

              </Field>
            )}

          </section>

          {/* Contact information */}
          <section className="space-y-4 border-t border-neutral-800 pt-5">

            <h3 className="text-sm font-semibold">
              Contact Details
            </h3>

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

              <Field label="Instagram username">

                <input
                  name="instagram"
                  value={form.instagram}
                  onChange={handleChange}
                  placeholder="@username"
                  className={inputClass}
                />

              </Field>

              <Field label="Location">

                <input
                  name="location"
                  value={form.location}
                  onChange={handleChange}
                  placeholder="Georgetown, Guyana"
                  className={inputClass}
                />

              </Field>

            </div>

          </section>

          {/* Business information */}
          <section className="space-y-4 border-t border-neutral-800 pt-5">

            <h3 className="text-sm font-semibold">
              Business Information
            </h3>

            <Field label="How did they find you?">

              <select
                name="source"
                value={form.source}
                onChange={handleChange}
                className={inputClass}
              >

                <option value="">
                  Select a source
                </option>

                {CLIENT_SOURCES.map((source) => (
                  <option key={source} value={source}>
                    {source}
                  </option>
                ))}

              </select>

            </Field>

            <Field label="Client notes">

              <textarea
                name="notes"
                value={form.notes}
                onChange={handleChange}
                rows={4}
                placeholder="Client preferences, agreements, special requirements..."
                className={`${inputClass} resize-y`}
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

            {client
              ? <Check size={17} />
              : <UserPlus size={17} />
            }

            {client
              ? 'Save Changes'
              : 'Create Client'
            }

          </button>

        </div>

      </form>

    </div>
  )
}
