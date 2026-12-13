
import { STORAGE_KEYS } from './constants'
import { readList, writeList } from './localStore'

const KEY = STORAGE_KEYS.TRANSACTIONS

// Newest first
export function getTransactions() {
  return readList(KEY).sort((a, b) =>
    String(b.date).localeCompare(String(a.date)) ||
    String(b.createdAt).localeCompare(String(a.createdAt))
  )
}

export function createTransaction(data) {
  const now = new Date().toISOString()

  const transaction = {
    ...data,
    amount: Number(data.amount || 0),
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  }

  writeList(KEY, [transaction, ...readList(KEY)])

  return transaction
}

export function updateTransaction(id, updates) {
  const list = readList(KEY)
  const existing = list.find((item) => item.id === id)

  if (!existing) throw new Error('Transaction not found')

  const updated = {
    ...existing,
    ...updates,
    amount: Number(updates.amount ?? existing.amount),
    id: existing.id,
    createdAt: existing.createdAt,
    updatedAt: new Date().toISOString(),
  }

  writeList(
    KEY,
    list.map((item) => (item.id === id ? updated : item))
  )

  return updated
}

export function deleteTransaction(id) {
  writeList(
    KEY,
    readList(KEY).filter((item) => item.id !== id)
  )
}
