
import { useState } from 'react'

import {
  Plus,
  Users,
  Pencil,
  Trash2,
} from 'lucide-react'

import useClients from '../hooks/useClients'

import {
  getClientInitials,
} from '../lib/clientService'

export default function Clients() {
  const {
    clients,
    addClient,
    editClient,
    removeClient,
  } = useClients()

  const [error, setError] = useState('')

  function handleTestClient() {
    try {
      addClient({
        name: 'Test Photography Client',
        type: 'Organisation',
        contactPerson: 'Test Contact',
        email: 'test@example.com',
        phone: '',
        instagram: '',
        location: 'Georgetown',
        source: 'Instagram',
        status: 'Active',
        notes: 'Temporary test client',
      })

      setError('')

    } catch (err) {
      setError(err.message)
    }
  }

  function handleTestEdit(client) {
    try {
      editClient(client.id, {
        name: 'Updated Test Client',
        status: 'Inactive',
      })

      setError('')

    } catch (err) {
      setError(err.message)
    }
  }

  function handleDelete(id) {
    const confirmed = window.confirm(
      'Delete this client?'
    )

    if (!confirmed) return

    try {
      removeClient(id)

      setError('')

    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <div className="min-w-0 space-y-6">

      {/* Page heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>

          <h1 className="text-3xl font-semibold tracking-tight">
            Clients
          </h1>

          <p className="mt-2 text-sm text-neutral-400">
            Manage your client relationships.
          </p>

        </div>

        <button
          onClick={handleTestClient}
          className="flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-black hover:bg-neutral-200"
        >
          <Plus size={18} />

          Create Test Client

        </button>

      </div>

      {/* Client statistics */}
      <div className="grid grid-cols-2 gap-3">

        <div className="rounded-xl border border-neutral-800 bg-[#161616] p-5">

          <p className="text-sm text-neutral-400">
            Total Clients
          </p>

          <p className="mt-3 text-2xl font-semibold">
            {clients.length}
          </p>

        </div>

        <div className="rounded-xl border border-neutral-800 bg-[#161616] p-5">

          <p className="text-sm text-neutral-400">
            Active Clients
          </p>

          <p className="mt-3 text-2xl font-semibold text-emerald-400">
            {clients.filter(
              (client) => client.status === 'Active'
            ).length}
          </p>

        </div>

      </div>

      {error && (
        <p
          role="alert"
          className="rounded-lg bg-red-500/10 p-3 text-sm text-red-400"
        >
          {error}
        </p>
      )}

      {/* Empty state */}
      {clients.length === 0 && (
        <div className="rounded-xl border border-dashed border-neutral-800 bg-[#161616] px-6 py-16 text-center">

          <Users
            size={40}
            className="mx-auto mb-4 text-neutral-500"
          />

          <h2 className="font-semibold">
            No clients yet
          </h2>

          <p className="mt-2 text-sm text-neutral-500">
            Create a test client to verify storage.
          </p>

        </div>
      )}

      {/* Client cards */}
      <div className="grid gap-4 lg:grid-cols-2">

        {clients.map((client) => (
          <section
            key={client.id}
            className="rounded-xl border border-neutral-800 bg-[#161616] p-5"
          >

            <div className="flex items-center gap-3">

              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-neutral-800 font-semibold">

                {getClientInitials(client.name)}

              </div>

              <div className="min-w-0 flex-1">

                <h2 className="truncate font-semibold">
                  {client.name}
                </h2>

                <p className="mt-1 text-xs text-neutral-500">
                  {client.type}
                </p>

              </div>

              <span className={`rounded-md px-2 py-1 text-xs ${
                client.status === 'Active'
                  ? 'bg-emerald-500/10 text-emerald-400'
                  : 'bg-neutral-800 text-neutral-400'
              }`}>
                {client.status}
              </span>

            </div>

            <div className="mt-5 space-y-2 text-sm text-neutral-400">

              <p>
                Email: {client.email || 'Not provided'}
              </p>

              <p>
                Phone: {client.phone || 'Not provided'}
              </p>

              <p>
                Location: {client.location || 'Not provided'}
              </p>

              <p>
                Source: {client.source || 'Not specified'}
              </p>

            </div>

            <div className="mt-5 flex gap-3 border-t border-neutral-800 pt-4">

              <button
                onClick={() => handleTestEdit(client)}
                className="flex items-center gap-2 rounded-lg border border-neutral-700 px-3 py-2 text-xs hover:bg-neutral-800"
              >
                <Pencil size={15} />

                Test Edit

              </button>

              <button
                onClick={() => handleDelete(client.id)}
                className="flex items-center gap-2 rounded-lg bg-red-500/10 px-3 py-2 text-xs text-red-400 hover:bg-red-500/20"
              >
                <Trash2 size={15} />

                Delete

              </button>

            </div>

          </section>
        ))}

      </div>

    </div>
  )
}
