
import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ShieldAlert } from 'lucide-react'

import useSettings from '../hooks/useSettings'
import { getStorageCounts } from '../lib/backup'

const DAYS = 14

// Nudges the user to back up, since data only lives on this device
export default function BackupReminder() {
  const { settings } = useSettings()
  const [now] = useState(() => Date.now())

  const hasData = getStorageCounts()
    .filter((item) => item.name !== 'SETTINGS')
    .some((item) => item.count > 0)

  if (!hasData) return null

  const last = settings.lastBackupAt
    ? new Date(settings.lastBackupAt)
    : null

  const daysAgo = last
    ? Math.floor((now - last.getTime()) / 86400000)
    : null

  if (last && daysAgo < DAYS) return null

  return (
    <Link
      to="/settings"
      className="flex items-start gap-3 rounded-xl border border-amber-500/30 bg-amber-500/5 p-4 hover:bg-amber-500/10"
    >
      <ShieldAlert size={20} className="mt-0.5 shrink-0 text-amber-400" />

      <div>
        <p className="text-sm font-medium text-amber-300">
          {last ? `Last backup was ${daysAgo} days ago` : 'You haven\u2019t backed up yet'}
        </p>

        <p className="mt-1 text-xs text-neutral-400">
          Your data is stored on this phone only. Tap to download a backup.
        </p>
      </div>
    </Link>
  )
}
