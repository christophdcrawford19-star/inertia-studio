
import { STORAGE_KEYS } from './constants'
import { readObject, writeObject } from './localStore'

const DEFAULTS = {
  setAsidePercent: 10,
}

export function getSettings() {
  return readObject(STORAGE_KEYS.SETTINGS, DEFAULTS)
}

export function updateSettings(updates) {
  return writeObject(STORAGE_KEYS.SETTINGS, {
    ...getSettings(),
    ...updates,
  })
}
