
import { STORAGE_KEYS } from './constants'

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

export function createClient(data) {
  const clients = getClients()

  const name = String(data.name || '').trim()

  if (!name) {
    throw new Error('Client name is required.')
  }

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
    name,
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

  updatedClient.name = String(
    updatedClient.name || ''
  ).trim()

  if (!updatedClient.name) {
    throw new Error('Client name is required.')
  }

  const updatedClients = clients.map(
    (client) =>
      client.id === id
        ? updatedClient
        : client
  )

  saveClients(updatedClients)

  return updatedClient
}

export function deleteClient(id) {
  const clients = getClients()

  const updatedClients = clients.filter(
    (client) => client.id !== id
  )

  saveClients(updatedClients)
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
