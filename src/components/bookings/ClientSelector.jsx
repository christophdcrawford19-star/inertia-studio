
import {
  UserCheck,
  Link2,
  Users,
} from 'lucide-react'

import {
  getClientInitials,
} from '../../lib/clientService'

const inputClass =
  'w-full rounded-lg border border-neutral-700 bg-[#202020] px-3 py-3 text-sm text-white outline-none focus:border-neutral-400'

export default function ClientSelector({
  clients = [],
  clientId = '',
  onSelect,
}) {
  const selectedClient = clients.find(
    (client) => client.id === clientId
  )

  const availableClients = clients
    .filter(
      (client) =>
        client.status !== 'Inactive' ||
        client.id === clientId
    )
    .sort((a, b) =>
      a.name.localeCompare(b.name)
    )

  return (
    <div className="space-y-3">

      {/* Client selection dropdown */}

      <label className="block space-y-2">

        <span className="text-xs font-medium text-neutral-400">
          Client Profile
        </span>

        <select
          value={clientId}
          onChange={(event) =>
            onSelect(event.target.value)
          }
          className={inputClass}
        >

          <option value="">
            Enter client manually
          </option>

          {clientId && !selectedClient && (
            <option value={clientId}>
              Unavailable client profile
            </option>
          )}

          {availableClients.map((client) => (

            <option
              key={client.id}
              value={client.id}
            >
              {client.name} — {client.type}
              {client.status === 'Inactive'
                ? ' (Inactive)'
                : ''}
            </option>

          ))}

        </select>

      </label>

      {/* Selected client preview */}

      {selectedClient && (

        <div className="rounded-xl border border-emerald-500/20 bg-emerald-500/5 p-4">

          <div className="flex items-center gap-3">

            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-neutral-800 font-semibold">

              {getClientInitials(
                selectedClient.name
              )}

            </div>

            <div className="min-w-0 flex-1">

              <p className="break-words text-sm font-semibold">
                {selectedClient.name}
              </p>

              <p className="mt-1 text-xs text-neutral-400">
                {selectedClient.type}
              </p>

            </div>

            <UserCheck
              size={21}
              className="text-emerald-400"
            />

          </div>

          {/* Contact information */}

          <div className="mt-3 space-y-1 border-t border-neutral-800 pt-3 text-xs text-neutral-400">

            {selectedClient.contactPerson && (
              <p>
                Contact: {selectedClient.contactPerson}
              </p>
            )}

            {selectedClient.phone && (
              <p>
                Phone: {selectedClient.phone}
              </p>
            )}

            {selectedClient.email && (
              <p className="break-all">
                Email: {selectedClient.email}
              </p>
            )}

          </div>

          <div className="mt-3 flex items-center gap-2 text-xs text-emerald-400">

            <Link2 size={14} />

            Linked to existing CRM profile

          </div>

        </div>

      )}

      {/* Missing client warning */}

      {clientId && !selectedClient && (
        <p className="text-xs text-amber-400">
          This client profile is unavailable.
          Select another client or enter details manually.
        </p>
      )}

      {/* Empty client database */}

      {availableClients.length === 0 && !clientId && (

        <div className="flex items-center gap-2 rounded-lg bg-neutral-800/50 p-3 text-xs text-neutral-400">

          <Users size={16} />

          No available client profiles.
          Enter the client details manually below.

        </div>

      )}

    </div>
  )
}
