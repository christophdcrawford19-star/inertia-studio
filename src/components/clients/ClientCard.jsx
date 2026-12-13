
import {
  Mail,
  Phone,
  Camera as Instagram,
  MapPin,
  User,
  Users,
  Pencil,
  Trash2,
  MessageCircle,
} from 'lucide-react'

import {
  getClientInitials,
} from '../../lib/clientService'

const statusStyles = {
  Active: 'bg-emerald-500/10 text-emerald-400',
  Inactive: 'bg-neutral-800 text-neutral-400',
  Prospective: 'bg-amber-500/10 text-amber-400',
}

function ContactDetail({
  icon: Icon,
  children,
}) {
  return (
    <div className="flex items-start gap-2 text-sm text-neutral-400">

      <Icon
        size={16}
        className="mt-0.5 shrink-0 text-neutral-500"
      />

      <span className="min-w-0 break-all">
        {children}
      </span>

    </div>
  )
}

export default function ClientCard({
  client,
  onEdit,
  onDelete,
}) {

  const phoneDigits = String(
    client.phone || ''
  ).replace(/\D/g, '')

  // Assume Guyana for seven-digit local numbers.
  const whatsappNumber = phoneDigits.length === 7
    ? `592${phoneDigits}`
    : phoneDigits

  const validWhatsApp =
    whatsappNumber.length >= 8 &&
    whatsappNumber.length <= 15 &&
    !whatsappNumber.startsWith('0')

  const instagramUsername = String(
    client.instagram || ''
  ).trim().replace(/^@/, '')

  const validInstagram =
    /^[a-zA-Z0-9._]{1,30}$/.test(
      instagramUsername
    )

  return (
    <article className="flex min-w-0 flex-col rounded-xl border border-neutral-800 bg-[#161616] p-5 transition-colors hover:border-neutral-700">

      {/* Client identity */}
      <div className="flex items-start gap-3">

        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-neutral-800 text-lg font-semibold">

          {getClientInitials(client.name)}

        </div>

        <div className="min-w-0 flex-1">

          <h2 className="break-words font-semibold">
            {client.name}
          </h2>

          <p className="mt-1 text-xs text-neutral-500">
            {client.type}
          </p>

        </div>

        <span className={`shrink-0 rounded-md px-2 py-1 text-xs font-medium ${
          statusStyles[client.status] ||
          'bg-neutral-800 text-neutral-400'
        }`}>
          {client.status}
        </span>

      </div>

      {/* Contact information */}
      <div className="mt-5 space-y-3 border-t border-neutral-800 pt-5">

        {client.contactPerson && (
          <ContactDetail icon={User}>
            {client.contactPerson}
          </ContactDetail>
        )}

        {client.email && (
          <ContactDetail icon={Mail}>
            {client.email}
          </ContactDetail>
        )}

        {client.phone && (
          <ContactDetail icon={Phone}>
            {client.phone}
          </ContactDetail>
        )}

        {client.instagram && (
          <ContactDetail icon={Instagram}>
            @{instagramUsername}
          </ContactDetail>
        )}

        {client.location && (
          <ContactDetail icon={MapPin}>
            {client.location}
          </ContactDetail>
        )}

        {client.source && (
          <ContactDetail icon={Users}>
            Source: {client.source}
          </ContactDetail>
        )}

        {!client.contactPerson &&
          !client.email &&
          !client.phone &&
          !client.instagram &&
          !client.location &&
          !client.source && (
            <p className="text-xs text-neutral-500">
              No contact information recorded.
            </p>
          )}

      </div>

      {/* Client notes */}
      {client.notes && (
        <div className="mt-5 rounded-lg bg-neutral-800/50 p-3">

          <p className="text-xs text-neutral-500">
            Client Notes
          </p>

          <p className="mt-2 whitespace-pre-wrap break-words text-xs leading-relaxed text-neutral-300">
            {client.notes}
          </p>

        </div>
      )}

      {/* Contact shortcuts */}
      {(client.email ||
        validWhatsApp ||
        validInstagram) && (

        <div className="mt-5 flex flex-wrap gap-2">

          {validWhatsApp && (
            <a
              href={`https://wa.me/${whatsappNumber}`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg bg-emerald-500/10 px-3 py-2 text-xs text-emerald-400 hover:bg-emerald-500/20"
            >

              <MessageCircle size={15} />

              WhatsApp

            </a>
          )}

          {client.email && (
            <a
              href={`mailto:${encodeURIComponent(client.email)}`}
              className="flex items-center gap-2 rounded-lg border border-neutral-700 px-3 py-2 text-xs text-neutral-300 hover:bg-neutral-800"
            >

              <Mail size={15} />

              Email

            </a>
          )}

          {validInstagram && (
            <a
              href={`https://www.instagram.com/${instagramUsername}/`}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-lg border border-neutral-700 px-3 py-2 text-xs text-neutral-300 hover:bg-neutral-800"
            >

              <Instagram size={15} />

              Instagram

            </a>
          )}

        </div>
      )}

      {/* Client management */}
      <div className="mt-auto pt-5">

        <div className="flex gap-3 border-t border-neutral-800 pt-4">

          <button
            onClick={() => onEdit(client)}
            className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-neutral-700 px-3 py-3 text-sm hover:bg-neutral-800"
          >

            <Pencil size={15} />

            Edit Client

          </button>

          <button
            onClick={() => onDelete(client.id)}
            aria-label={`Delete ${client.name}`}
            className="rounded-lg bg-red-500/10 px-4 text-red-400 hover:bg-red-500/20"
          >

            <Trash2 size={17} />

          </button>

        </div>

      </div>

    </article>
  )
}
