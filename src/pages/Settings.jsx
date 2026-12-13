
import { useRef, useState } from 'react'
import { Download, Upload, ShieldCheck } from 'lucide-react'

import {
  exportBackup,
  importBackup,
  getStorageCounts,
  downloadTransactionsCsv,
} from '../lib/backup'

import { getTransactions } from '../lib/transactionService'

const LABELS = {
  BOOKINGS: 'Bookings',
  CLIENTS: 'Clients',
  TRANSACTIONS: 'Transactions',
  EQUIPMENT: 'Equipment goals',
  SETTINGS: 'Settings',
}

export default function Settings() {
  const fileRef = useRef(null)
  const [message, setMessage] = useState(null)

  const counts = getStorageCounts().filter(
    (item) => item.name !== 'SETTINGS'
  )

  async function handleFile(event) {
    const file = event.target.files?.[0]

    event.target.value = ''

    if (!file) return

    if (
      !window.confirm(
        'Restoring a backup replaces ALL current data on this device. Continue?'
      )
    ) {
      return
    }

    try {
      importBackup(await file.text())
      window.location.reload()
    } catch (error) {
      setMessage({ type: 'error', text: error.message })
    }
  }

  return (
    <div className="min-w-0 max-w-2xl space-y-6">

      <div>
        <h1 className="text-3xl font-semibold tracking-tight">Settings</h1>
        <p className="mt-2 text-sm text-neutral-400">
          Back up and restore your business data.
        </p>
      </div>

      <section className="rounded-xl border border-neutral-800 bg-[#161616] p-5 md:p-6">
        <div className="flex items-start gap-3">
          <ShieldCheck size={20} className="mt-0.5 shrink-0 text-emerald-400" />
          <p className="text-sm leading-relaxed text-neutral-400">
            Your data is stored in this browser on this device only. Clearing
            browser data or switching phones will erase it, so download a
            backup regularly and keep the file somewhere safe.
          </p>
        </div>

        <dl className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4">
          {counts.map((item) => (
            <div key={item.name} className="rounded-lg bg-[#202020] p-3">
              <dt className="text-xs text-neutral-500">{LABELS[item.name]}</dt>
              <dd className="mt-1 text-lg font-semibold">{item.count}</dd>
            </div>
          ))}
        </dl>

        <div className="mt-5 flex flex-wrap gap-3">
          <button
            onClick={exportBackup}
            className="flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-black hover:bg-neutral-200"
          >
            <Download size={16} />
            Download backup
          </button>

          <button
            onClick={() => fileRef.current?.click()}
            className="flex items-center gap-2 rounded-lg border border-neutral-700 px-4 py-3 text-sm text-neutral-300 hover:bg-neutral-800"
          >
            <Upload size={16} />
            Restore from backup
          </button>

          <input
            ref={fileRef}
            type="file"
            accept="application/json,.json"
            onChange={handleFile}
            className="hidden"
          />
        </div>

        {message && (
          <p
            role="alert"
            className={`mt-4 text-sm ${
              message.type === 'error' ? 'text-red-400' : 'text-emerald-400'
            }`}
          >
            {message.text}
          </p>
        )}
      </section>

      <section className="rounded-xl border border-neutral-800 bg-[#161616] p-5 md:p-6">
        <h2 className="font-semibold">Export for your records</h2>

        <p className="mt-1 text-sm text-neutral-500">
          A spreadsheet-friendly list of all income and expenses.
        </p>

        <button
          onClick={() => downloadTransactionsCsv(getTransactions())}
          className="mt-4 flex items-center gap-2 rounded-lg border border-neutral-700 px-4 py-3 text-sm text-neutral-300 hover:bg-neutral-800"
        >
          <Download size={16} />
          Transactions CSV
        </button>
      </section>

    </div>
  )
}
