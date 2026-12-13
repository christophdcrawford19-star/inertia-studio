
import { STORAGE_KEYS } from './constants'

const APP_ID = 'inertia-studio-backup'

function download(filename, content, type) {
  const url = URL.createObjectURL(new Blob([content], { type }))
  const link = document.createElement('a')

  link.href = url
  link.download = filename
  document.body.appendChild(link)
  link.click()
  link.remove()

  URL.revokeObjectURL(url)
}

function stamp() {
  return new Date().toISOString().slice(0, 10)
}

export function getStorageCounts() {
  return Object.entries(STORAGE_KEYS).map(([name, key]) => {
    try {
      const parsed = JSON.parse(localStorage.getItem(key) || 'null')

      return {
        name,
        count: Array.isArray(parsed) ? parsed.length : parsed ? 1 : 0,
      }
    } catch {
      return { name, count: 0 }
    }
  })
}

export function exportBackup() {
  const data = {}

  Object.values(STORAGE_KEYS).forEach((key) => {
    const stored = localStorage.getItem(key)

    if (stored) data[key] = JSON.parse(stored)
  })

  download(
    `inertia-studio-backup-${stamp()}.json`,
    JSON.stringify(
      {
        app: APP_ID,
        version: 1,
        exportedAt: new Date().toISOString(),
        data,
      },
      null,
      2
    ),
    'application/json'
  )
}

// Replaces current data with the backup. Throws if the file is not valid.
export function importBackup(text) {
  let backup

  try {
    backup = JSON.parse(text)
  } catch {
    throw new Error('That file is not valid JSON.')
  }

  if (backup?.app !== APP_ID || typeof backup.data !== 'object') {
    throw new Error('That file is not an Inertia Studio backup.')
  }

  const allowed = Object.values(STORAGE_KEYS)
  const entries = Object.entries(backup.data).filter(([key]) =>
    allowed.includes(key)
  )

  if (entries.length === 0) {
    throw new Error('The backup contains no data.')
  }

  allowed.forEach((key) => localStorage.removeItem(key))

  entries.forEach(([key, value]) => {
    localStorage.setItem(key, JSON.stringify(value))
  })

  return entries.length
}

function csvCell(value) {
  const text = String(value ?? '')

  return /[",\n]/.test(text) ? `"${text.replace(/"/g, '""')}"` : text
}

export function downloadTransactionsCsv(transactions) {
  const header = ['Date', 'Type', 'Title', 'Category', 'Amount (GYD)', 'Method', 'Notes']

  const rows = [...transactions]
    .sort((a, b) => a.date.localeCompare(b.date))
    .map((item) => [
      item.date,
      item.type,
      item.title,
      item.category,
      item.amount,
      item.method,
      item.notes,
    ])

  const csv = [header, ...rows]
    .map((row) => row.map(csvCell).join(','))
    .join('\n')

  download(`inertia-studio-transactions-${stamp()}.csv`, csv, 'text/csv')
}
