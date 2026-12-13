
import useLocalStore from './useLocalStore'
import { getSettings, updateSettings } from '../lib/settingsService'

export default function useSettings() {
  const settings = useLocalStore(getSettings)

  return { settings, saveSettings: updateSettings }
}
