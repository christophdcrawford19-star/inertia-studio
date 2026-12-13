
import { STORAGE_KEYS } from './constants'
import { hasLinkedBookings } from './clientBookingService'

export function getClients() {
  const storedClients = localStorage.getItem(
    STORAGE_KEYS.CLIENTS
  )

  if (!storedClients) {
    return []
  }

  const clients = JSON.parse(storedClients)

  if (!Array.isArray(clients)) {
    throw new Error('Invalid client storage data.')
  }

  return clients
}

function saveClients(clients) {
  localStorage.setItem(
    STORAGE_KEYS.CLIENTS,
    JSON.stringify(clients)
  )

  return clients
}

function normalizePhone(phone) {
  const digits = String(phone || '')
    .replace(/\D/g, '')

  return digits.length === 7
    ? `592${digits}`
    : digits
}

function normalizeEmail(email) {
  return String(email || '')
    .trim()
    .toLowerCase()
}

function normalizeInstagram(instagram) {
  return String(instagram || '')
    .trim()
    .replace(/^@/, '')
    .toLowerCase()
}

function validateClient(data, clients, excludeId = null) {

  if (!String(data.name || '').trim()) {
    throw new Error('Client name is required.')
  }

  const email = normalizeEmail(data.email)
  const phone = normalizePhone(data.phone)
  const instagram = normalizeInstagram(data.instagram)

  const otherClients = clients.filter(
    (client) => client.id !== excludeId
  )

  if (
    email &&
    otherClients.some(
      (client) =>
        normalizeEmail(client.email) === email
    )
  ) {
    throw new Error(
      'A client with this email address already exists.'
    )
  }

  if (
    phone &&
    otherClients.some(
      (client) =>
        normalizePhone(client.phone) === phone
    )
  ) {
    throw new Error(
      'A client with this phone number already exists.'
    )
  }

  if (
    instagram &&
    otherClients.some(
      (client) =>
        normalizeInstagram(client.instagram) === instagram
    )
  ) {
    throw new Error(
      'A client with this Instagram username already exists.'
    )
  }
}

export function createClient(data) {
  const clients = getClients()

  validateClient(data, clients)

  const timestamp = new Date().toISOString()

  const newClient = {
    type: 'Individual',
    status: 'Active',
    contactPerson: '',
    email: '',
    phone: '',
    instagram: '',
    location: '',
    source: '',
    notes: '',
    ...data,
    name: String(data.name).trim(),
    id: crypto.randomUUID(),
    createdAt: timestamp,
    updatedAt: timestamp,
  }

  saveClients([
    newClient,
    ...clients,
  ])

  return newClient
}

export function getClientById(id) {
  return getClients().find(
    (client) => client.id === id
  )
}

export function updateClient(id, updates) {
  const clients = getClients()

  const existingClient = clients.find(
    (client) => client.id === id
  )

  if (!existingClient) {
    throw new Error('Client not found.')
  }

  const updatedClient = {
    ...existingClient,
    ...updates,
    id: existingClient.id,
    createdAt: existingClient.createdAt,
    updatedAt: new Date().toISOString(),
  }

  validateClient(
    updatedClient,
    clients,
    id
  )

  updatedClient.name = String(
    updatedClient.name
  ).trim()

  saveClients(
    clients.map((client) =>
      client.id === id
        ? updatedClient
        : client
    )
  )

  return updatedClient
}

export function deleteClient(id) {
  if (hasLinkedBookings(id)) {
    throw new Error(
      'This client has linked bookings and cannot be deleted. Set their status to Inactive instead.'
    )
  }

  const clients = getClients()

  saveClients(
    clients.filter(
      (client) => client.id !== id
    )
  )
}

export function searchClients(query) {
  const searchTerm = query.trim().toLowerCase()

  return getClients().filter((client) => {

    const searchableText = [
      client.name,
      client.contactPerson,
      client.email,
      client.phone,
      client.instagram,
      client.location,
    ].join(' ').toLowerCase()

    return searchableText.includes(searchTerm)
  })
}

export function getClientInitials(name) {
  return String(name || '')
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((word) => word.charAt(0))
    .join('')
    .toUpperCase() || '?'
}
