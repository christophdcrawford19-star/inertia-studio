
import {
  Camera,
  ArrowRight,
} from 'lucide-react'

import { Link } from 'react-router-dom'

const stageColors = {
  Scheduled: 'bg-amber-400',
  Photographed: 'bg-blue-400',
  Editing: 'bg-purple-400',
  'Ready for Delivery': 'bg-teal-400',
  Delivered: 'bg-emerald-400',
}

export default function ProductionOverview({
  workflow = [],
}) {
  const total = workflow.reduce(
    (sum, item) => sum + item.count,
    0
  )

  const delivered = workflow.find(
    (item) => item.stage === 'Delivered'
  )?.count || 0

  const completionRate = total > 0
    ? Math.round(delivered / total * 100)
    : 0

  return (
    <section className="rounded-xl border border-neutral-800 bg-[#161616] p-5">

      {/* Header */}
      <div className="flex items-center justify-between gap-3">

        <div>

          <h2 className="text-lg font-semibold">
            Production Overview
          </h2>

          <p className="mt-1 text-xs text-neutral-500">
            Photography and editing pipeline
          </p>

        </div>

        <Camera
          size={22}
          className="text-neutral-500"
        />

      </div>

      {/* Completion summary */}
      <div className="mt-5 grid grid-cols-2 gap-3">

        <div className="rounded-lg bg-neutral-800/60 p-4">

          <p className="text-xs text-neutral-400">
            In Progress
          </p>

          <p className="mt-2 text-2xl font-semibold">
            {total - delivered}
          </p>

        </div>

        <div className="rounded-lg bg-neutral-800/60 p-4">

          <p className="text-xs text-neutral-400">
            Completion Rate
          </p>

          <p className="mt-2 text-2xl font-semibold text-emerald-400">
            {completionRate}%
          </p>

        </div>

      </div>

      {/* Workflow distribution */}
      <div className="mt-6 space-y-4">

        {workflow.map((item) => {

          const percentage = total > 0
            ? item.count / total * 100
            : 0

          return (
            <div key={item.stage}>

              <div className="mb-2 flex items-center justify-between">

                <div className="flex items-center gap-2">

                  <span className={`h-2 w-2 rounded-full ${
                    stageColors[item.stage] ||
                    'bg-neutral-400'
                  }`} />

                  <span className="text-xs text-neutral-300">
                    {item.stage}
                  </span>

                </div>

                <span className="text-xs text-neutral-400">
                  {item.count}
                </span>

              </div>

              <div className="h-2 overflow-hidden rounded-full bg-neutral-800">

                <div
                  className={`h-full rounded-full transition-all ${
                    stageColors[item.stage] ||
                    'bg-neutral-400'
                  }`}
                  style={{ width: `${percentage}%` }}
                />

              </div>

            </div>
          )
        })}

      </div>

      <Link
        to="/bookings?view=workflow"
        className="mt-6 flex items-center gap-2 text-xs text-neutral-400 hover:text-white"
      >
        View production workflow
        <ArrowRight size={14} />
      </Link>

    </section>
  )
}
