
import { useState } from 'react'

import {
  Plus,
  Users,
  UserCheck,
  UserPlus,
  Building2,
  Search,
} from 'lucide-react'

import { useSearchParams } from 'react-router-dom'

import useClients from '../hooks/useClients'

import ClientForm from '../components/clients/ClientForm'
import ClientCard from '../components/clients/ClientCard'

import {
  CLIENT_TYPES,
  CLIENT_STATUSES,
} from '../lib/constants'

const filterClass =
  'min-w-0 rounded-lg border border-neutral-800 bg-[#161616] px-3 py-3 text-sm text-neutral-300 outline-none focus:border-neutral-500'

function SummaryCard({
  title,
  value,
  icon: Icon,
  color = 'text-white',
}) {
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

      <p className={`mt-3 text-2xl font-semibold ${color}`}>
        {value}
      </p>

    </div>
  )
}

export default function Clients() {

  const {
    clients,
    addClient,
    editClient,
    removeClient,
  } = useClients()

  const [searchParams, setSearchParams] =
    useSearchParams()

  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState('All')
  const [typeFilter, setTypeFilter] = useState('All')
  const [sortOrder, setSortOrder] = useState('newest')
  const [editingClient, setEditingClient] = useState(null)
  const [error, setError] = useState('')

  const showForm =
    searchParams.get('action') === 'new' ||
    editingClient !== null

  const stats = [
    {
      title: 'Total Clients',
      value: clients.length,
      icon: Users,
    },
    {
      title: 'Active Clients',
      value: clients.filter(
        (client) => client.status === 'Active'
      ).length,
      icon: UserCheck,
      color: 'text-emerald-400',
    },
    {
      title: 'Prospective Clients',
      value: clients.filter(
        (client) => client.status === 'Prospective'
      ).length,
      icon: UserPlus,
      color: 'text-amber-400',
    },
    {
      title: 'Organisations & Businesses',
      value: clients.filter(
        (client) =>
          client.type === 'Organisation' ||
          client.type === 'Business'
      ).length,
      icon: Building2,
    },
  ]

  // Search, filtering and sorting
  const filteredClients = clients
    .filter((client) => {

      const searchableText = [
        client.name,
        client.contactPerson,
        client.email,
        client.phone,
        client.instagram,
        client.location,
        client.source,
      ].join(' ').toLowerCase()

      const matchesSearch =
        searchableText.includes(
          search.trim().toLowerCase()
        )

      const matchesStatus =
        statusFilter === 'All' ||
        client.status === statusFilter

      const matchesType =
        typeFilter === 'All' ||
        client.type === typeFilter

      return (
        matchesSearch &&
        matchesStatus &&
        matchesType
      )
    })
    .sort((a, b) => {

      if (sortOrder === 'alphabetical') {
        return a.name.localeCompare(b.name)
      }

      if (sortOrder === 'reverse') {
        return b.name.localeCompare(a.name)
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

  function openForm() {
    setEditingClient(null)

    setSearchParams({ action: 'new' })
  }

  function closeForm() {
    setEditingClient(null)

    setSearchParams({}, { replace: true })
  }

  function handleEdit(client) {
    setEditingClient(client)
  }

  function handleSave(data) {

    if (editingClient) {
      editClient(editingClient.id, data)
    } else {
      addClient(data)
    }

    setError('')
    closeForm()
  }

  function handleDelete(id) {

    const confirmed = window.confirm(
      'Are you sure you want to delete this client? This cannot be undone.'
    )

    if (!confirmed) return

    try {

      removeClient(id)

      setError('')

    } catch (err) {

      setError(
        err.message || 'Unable to delete client.'
      )

    }
  }

  function resetFilters() {
    setSearch('')
    setStatusFilter('All')
    setTypeFilter('All')
    setSortOrder('newest')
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
          onClick={openForm}
          className="flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-black hover:bg-neutral-200"
        >

          <Plus size={18} />

          New Client

        </button>

      </div>

      {/* Client summary statistics */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">

        {stats.map((stat) => (
          <SummaryCard
            key={stat.title}
            {...stat}
          />
        ))}

      </div>

      {/* Search and filters */}
      <section className="space-y-3 rounded-xl border border-neutral-800 bg-[#161616] p-4">

        <div className="relative">

          <Search
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
          />

          <input
            value={search}
            onChange={(event) =>
              setSearch(event.target.value)
            }
            aria-label="Search clients"
            placeholder="Search clients by name, email or phone..."
            className="w-full rounded-lg border border-neutral-800 bg-[#202020] py-3 pl-10 pr-4 text-sm outline-none focus:border-neutral-500"
          />

        </div>

        <div className="grid gap-3 sm:grid-cols-3">

          <select
            value={statusFilter}
            onChange={(event) =>
              setStatusFilter(event.target.value)
            }
            aria-label="Filter by client status"
            className={filterClass}
          >

            <option value="All">
              All statuses
            </option>

            {CLIENT_STATUSES.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}

          </select>

          <select
            value={typeFilter}
            onChange={(event) =>
              setTypeFilter(event.target.value)
            }
            aria-label="Filter by client type"
            className={filterClass}
          >

            <option value="All">
              All client types
            </option>

            {CLIENT_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}

          </select>

          <select
            value={sortOrder}
            onChange={(event) =>
              setSortOrder(event.target.value)
            }
            aria-label="Sort clients"
            className={filterClass}
          >

            <option value="newest">
              Recently added
            </option>

            <option value="oldest">
              Oldest added
            </option>

            <option value="alphabetical">
              Name: A–Z
            </option>

            <option value="reverse">
              Name: Z–A
            </option>

          </select>

        </div>

      </section>

      {/* Results count */}
      <div className="flex items-center justify-between gap-3">

        <p className="text-sm text-neutral-500">
          Showing {filteredClients.length} of {clients.length} clients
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

      {/* Empty state */}
      {clients.length === 0 && (

        <div className="flex flex-col items-center rounded-xl border border-dashed border-neutral-800 bg-[#161616] px-6 py-16 text-center">

          <Users
            size={40}
            strokeWidth={1.5}
            className="mb-4 text-neutral-500"
          />

          <h2 className="text-lg font-semibold">
            No clients yet
          </h2>

          <p className="mt-2 text-sm text-neutral-500">
            Add your first photography client.
          </p>

          <button
            onClick={openForm}
            className="mt-6 rounded-lg bg-white px-4 py-3 text-sm font-medium text-black"
          >
            Create Client
          </button>

        </div>

      )}

      {/* No matching clients */}
      {clients.length > 0 &&
        filteredClients.length === 0 && (

          <div className="rounded-xl border border-neutral-800 bg-[#161616] p-12 text-center">

            <Search
              size={32}
              className="mx-auto mb-4 text-neutral-500"
            />

            <h2 className="font-semibold">
              No matching clients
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

      {/* Client cards */}
      <div className="grid gap-4 lg:grid-cols-2 2xl:grid-cols-3">

        {filteredClients.map((client) => (

          <ClientCard
            key={client.id}
            client={client}
            onEdit={handleEdit}
            onDelete={handleDelete}
          />

        ))}

      </div>

      {/* Create and edit client modal */}
      {showForm && (

        <ClientForm
          key={editingClient?.id || 'new'}
          client={editingClient}
          onClose={closeForm}
          onSubmit={handleSave}
        />

      )}

    </div>
  )
}
