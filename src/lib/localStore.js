
export const STORE_EVENT = 'inertia-store-updated'

export function notifyStore() {
  window.dispatchEvent(new Event(STORE_EVENT))
}

export function readList(key) {
  try {
    const stored = localStorage.getItem(key)

    if (!stored) return []

    const parsed = JSON.parse(stored)

    return Array.isArray(parsed) ? parsed : []
  } catch {
    return []
  }
}

export function writeList(key, list) {
  localStorage.setItem(key, JSON.stringify(list))
  notifyStore()

  return list
}

export function readObject(key, fallback = {}) {
  try {
    const stored = localStorage.getItem(key)

    if (!stored) return fallback

    const parsed = JSON.parse(stored)

    return parsed && typeof parsed === 'object' && !Array.isArray(parsed)
      ? { ...fallback, ...parsed }
      : fallback
  } catch {
    return fallback
  }
}

export function writeObject(key, value) {
  localStorage.setItem(key, JSON.stringify(value))
  notifyStore()

  return value
}
