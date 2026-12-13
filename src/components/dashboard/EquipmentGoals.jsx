
import { Camera, ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import useEquipment from '../../hooks/useEquipment'
import { getGoalStats } from '../../lib/financeAnalytics'
import { formatCurrency } from '../../lib/formatCurrency'

export default function EquipmentGoals() {
  const { goals } = useEquipment()
  const equipmentGoals = goals
    .filter((goal) => !goal.purchased)
    .slice(0, 3)

  return (
    <section className="rounded-xl border border-neutral-800 bg-[#161616] p-5 md:p-6">

      <div className="flex items-center justify-between">

        <h2 className="text-lg font-semibold">
          Equipment Goals
        </h2>

        <Camera
          size={20}
          className="text-neutral-500"
        />

      </div>

      <p className="mt-1 text-sm text-neutral-500">
        Track your next equipment upgrades.
      </p>

      {equipmentGoals.length === 0 && (
        <p className="mt-6 text-sm text-neutral-500">
          No active goals. Add the gear you&apos;re saving for.
        </p>
      )}

      <div className="mt-6 space-y-6">

        {equipmentGoals.map((goal) => {
          const { saved, progress } = getGoalStats(goal)

          return (
            <div key={goal.id}>

              <h3 className="text-sm font-medium">
                {goal.name}
              </h3>

              <div className="mb-2 mt-2 flex items-center justify-between">

                <span className="text-xs text-neutral-400">
                  {formatCurrency(saved)} saved
                </span>

                <span className="text-xs font-medium text-emerald-400">
                  {progress}%
                </span>

              </div>

              <div className="h-2 overflow-hidden rounded-full bg-neutral-800">

                <div
                  className="h-full rounded-full bg-emerald-400 transition-all duration-500"
                  style={{
                    width: `${Math.min(100, Math.max(0, progress))}%`,
                  }}
                />

              </div>

              <p className="mt-2 text-xs text-neutral-500">
                Target: {formatCurrency(goal.target)}
              </p>

            </div>
          )
        })}

      </div>

      <Link
        to="/equipment"
        className="mt-6 flex items-center justify-center gap-2 rounded-lg border border-neutral-800 py-3 text-sm text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white"
      >
        Manage equipment goals
        <ArrowRight size={16} />
      </Link>

    </section>
  )
}
