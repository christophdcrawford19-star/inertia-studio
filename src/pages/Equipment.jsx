
import { useState } from 'react'

import {
  Plus,
  Camera,
  Target,
  PiggyBank,
  Pencil,
  Trash2,
  CheckCircle2,
  Undo2,
  ChevronDown,
} from 'lucide-react'

import useEquipment from '../hooks/useEquipment'
import useTransactions from '../hooks/useTransactions'
import useSettings from '../hooks/useSettings'

import {
  GoalForm,
  ContributionForm,
  PurchaseForm,
} from '../components/equipment/EquipmentForms'

import { formatCurrency } from '../lib/formatCurrency'

import {
  getCurrentMonthKey,
  getMonthKey,
  getMonthTotals,
  getGoalStats,
} from '../lib/financeAnalytics'

import { updateSettings } from '../lib/settingsService'

function SummaryCard({ title, value, icon: Icon, color = 'text-white' }) {
  return (
    <div className="min-w-0 rounded-xl border border-neutral-800 bg-[#161616] p-4 md:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-neutral-400 sm:text-sm">{title}</p>
        <Icon size={18} className="shrink-0 text-neutral-500" />
      </div>

      <p className={`mt-3 break-words text-xl font-semibold md:text-2xl ${color}`}>
        {value}
      </p>
    </div>
  )
}

function GoalCard({
  goal,
  onAddSavings,
  onEdit,
  onDelete,
  onPurchase,
  onReopen,
  onRemoveContribution,
}) {
  const [open, setOpen] = useState(false)

  const stats = getGoalStats(goal)
  const history = [...(goal.contributions || [])].sort((a, b) =>
    b.date.localeCompare(a.date)
  )

  return (
    <article className={`rounded-xl border bg-[#161616] p-5 md:p-6 ${
      goal.purchased ? 'border-emerald-500/30' : 'border-neutral-800'
    }`}>

      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <h3 className="truncate font-semibold">{goal.name}</h3>

          {goal.notes && (
            <p className="mt-1 text-xs text-neutral-500">{goal.notes}</p>
          )}
        </div>

        <div className="flex shrink-0">
          <button
            onClick={() => onEdit(goal)}
            aria-label={`Edit ${goal.name}`}
            className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-800 hover:text-white"
          >
            <Pencil size={16} />
          </button>
          <button
            onClick={() => onDelete(goal)}
            aria-label={`Delete ${goal.name}`}
            className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-800 hover:text-red-400"
          >
            <Trash2 size={16} />
          </button>
        </div>
      </div>

      <div className="mt-5 flex items-end justify-between gap-3">
        <p className="text-2xl font-semibold tracking-tight">
          {formatCurrency(stats.saved)}
          <span className="ml-2 text-sm font-normal text-neutral-500">
            of {formatCurrency(stats.target)}
          </span>
        </p>

        <span className="text-sm font-medium text-emerald-400">
          {stats.progress}%
        </span>
      </div>

      <div className="mt-3 h-2 overflow-hidden rounded-full bg-neutral-800">
        <div
          className="h-full rounded-full bg-emerald-400 transition-all duration-500"
          style={{ width: `${stats.progress}%` }}
        />
      </div>

      {goal.purchased ? (
        <p className="mt-3 text-sm text-emerald-400">
          Purchased{goal.purchasedAt ? ` on ${goal.purchasedAt}` : ''}
          {goal.purchasePrice ? ` for ${formatCurrency(goal.purchasePrice)}` : ''}
        </p>
      ) : (
        <p className="mt-3 text-sm text-neutral-400">
          {formatCurrency(stats.remaining)} to go
          {stats.eta && stats.eta !== 'Fully funded' &&
            ` · on pace for ${stats.eta}`}
          {stats.eta === 'Fully funded' && ' · fully funded'}
          {!stats.eta && ' · add savings to see a completion estimate'}
        </p>
      )}

      <div className="mt-4 flex flex-wrap gap-2">
        {!goal.purchased && (
          <>
            <button
              onClick={() => onAddSavings(goal)}
              className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black hover:bg-neutral-200"
            >
              Add savings
            </button>

            <button
              onClick={() => onPurchase(goal, stats.saved)}
              className="flex items-center gap-2 rounded-lg border border-neutral-700 px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-800"
            >
              <CheckCircle2 size={16} />
              Mark purchased
            </button>
          </>
        )}

        {goal.purchased && (
          <button
            onClick={() => onReopen(goal)}
            className="flex items-center gap-2 rounded-lg border border-neutral-700 px-4 py-2 text-sm text-neutral-300 hover:bg-neutral-800"
          >
            <Undo2 size={16} />
            Reopen goal
          </button>
        )}

        {history.length > 0 && (
          <button
            onClick={() => setOpen(!open)}
            aria-expanded={open}
            className="ml-auto flex items-center gap-1 text-xs text-neutral-500 hover:text-white"
          >
            History ({history.length})
            <ChevronDown
              size={14}
              className={`transition-transform ${open ? 'rotate-180' : ''}`}
            />
          </button>
        )}
      </div>

      {open && (
        <div className="mt-4 divide-y divide-neutral-800 border-t border-neutral-800">
          {history.map((item) => (
            <div key={item.id} className="flex items-center gap-3 py-3 text-sm">
              <div className="min-w-0 flex-1">
                <p className="font-medium text-emerald-400">
                  +{formatCurrency(item.amount)}
                </p>
                <p className="truncate text-xs text-neutral-500">
                  {item.date}{item.note ? ` · ${item.note}` : ''}
                </p>
              </div>

              <button
                onClick={() => onRemoveContribution(goal, item)}
                aria-label="Remove this saving entry"
                className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-800 hover:text-red-400"
              >
                <Trash2 size={15} />
              </button>
            </div>
          ))}
        </div>
      )}

    </article>
  )
}

export default function Equipment() {
  const {
    goals,
    addGoal,
    editGoal,
    removeGoal,
    addContribution,
    removeContribution,
    purchaseGoal,
    reopenGoal,
  } = useEquipment()

  const { transactions } = useTransactions()
  const { settings } = useSettings()

  const [modal, setModal] = useState(null)
  const [suggestGoalId, setSuggestGoalId] = useState('')

  const activeGoals = goals.filter((goal) => !goal.purchased)
  const doneGoals = goals.filter((goal) => goal.purchased)

  const totalSaved = activeGoals.reduce(
    (total, goal) => total + getGoalStats(goal).saved, 0
  )
  const totalTarget = activeGoals.reduce(
    (total, goal) => total + Number(goal.target || 0), 0
  )

  // Set-aside suggestion based on this month's income
  const currentMonth = getCurrentMonthKey()
  const percent = Number(settings.setAsidePercent || 0)
  const monthIncome = getMonthTotals(transactions, currentMonth).income

  const savedThisMonth = goals.reduce(
    (total, goal) =>
      total +
      (goal.contributions || [])
        .filter((item) => getMonthKey(item.date) === currentMonth)
        .reduce((sum, item) => sum + Number(item.amount || 0), 0),
    0
  )

  const suggested = Math.max(
    0,
    Math.round((monthIncome * percent) / 100) - savedThisMonth
  )

  const suggestGoal =
    activeGoals.find((goal) => goal.id === suggestGoalId) || activeGoals[0]

  function handleDelete(goal) {
    if (window.confirm(`Delete "${goal.name}" and its savings history?`)) {
      removeGoal(goal.id)
    }
  }

  function handleRemoveContribution(goal, item) {
    if (window.confirm(`Remove ${formatCurrency(item.amount)} saved on ${item.date}?`)) {
      removeContribution(goal.id, item.id)
    }
  }

  return (
    <div className="min-w-0 space-y-6">

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">
            Equipment Goals
          </h1>
          <p className="mt-2 text-sm text-neutral-400">
            Save toward the gear that grows the business.
          </p>
        </div>

        <button
          onClick={() => setModal({ type: 'goal' })}
          className="flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-black hover:bg-neutral-200"
        >
          <Plus size={18} />
          New goal
        </button>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-3">
        <SummaryCard
          title="Saved toward goals"
          value={formatCurrency(totalSaved)}
          icon={PiggyBank}
          color="text-emerald-400"
        />
        <SummaryCard
          title="Still to save"
          value={formatCurrency(Math.max(0, totalTarget - totalSaved))}
          icon={Target}
        />
        <SummaryCard
          title="Active goals"
          value={activeGoals.length}
          icon={Camera}
        />
      </div>

      {activeGoals.length > 0 && (
        <section className="rounded-xl border border-neutral-800 bg-[#161616] p-5 md:p-6">
          <h2 className="text-lg font-semibold">Set aside from income</h2>

          <p className="mt-1 text-sm text-neutral-500">
            Put a share of each month&apos;s income toward your gear.
          </p>

          <div className="mt-4 flex flex-wrap items-end gap-4">
            <label className="block space-y-2">
              <span className="text-sm text-neutral-400">Percentage</span>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min="0"
                  max="100"
                  value={settings.setAsidePercent}
                  onChange={(e) =>
                    updateSettings({
                      setAsidePercent: Math.min(100, Math.max(0, Number(e.target.value))),
                    })
                  }
                  className="w-24 rounded-lg border border-neutral-700 bg-[#202020] px-3 py-3 text-sm text-white outline-none focus:border-neutral-400"
                />
                <span className="text-sm text-neutral-500">%</span>
              </div>
            </label>

            <label className="block min-w-[200px] flex-1 space-y-2">
              <span className="text-sm text-neutral-400">Goal</span>
              <select
                value={suggestGoal?.id || ''}
                onChange={(e) => setSuggestGoalId(e.target.value)}
                className="w-full rounded-lg border border-neutral-700 bg-[#202020] px-3 py-3 text-sm text-white outline-none focus:border-neutral-400"
              >
                {activeGoals.map((goal) => (
                  <option key={goal.id} value={goal.id}>{goal.name}</option>
                ))}
              </select>
            </label>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-[#202020] p-4">
            <p className="text-sm text-neutral-300">
              {monthIncome > 0 ? (
                <>
                  {percent}% of this month&apos;s income of{' '}
                  {formatCurrency(monthIncome)} is{' '}
                  {formatCurrency(Math.round((monthIncome * percent) / 100))}.
                  {savedThisMonth > 0 &&
                    ` You've already saved ${formatCurrency(savedThisMonth)} this month.`}
                  {' '}Suggested now:{' '}
                  <span className="font-semibold text-white">
                    {formatCurrency(suggested)}
                  </span>
                </>
              ) : (
                'Log some income in Finances this month and a suggested amount will appear here.'
              )}
            </p>

            {suggested > 0 && suggestGoal && (
              <button
                onClick={() =>
                  setModal({
                    type: 'contribution',
                    goal: suggestGoal,
                    amount: suggested,
                  })
                }
                className="rounded-lg bg-white px-4 py-2 text-sm font-medium text-black hover:bg-neutral-200"
              >
                Add to {suggestGoal.name}
              </button>
            )}
          </div>

          <p className="mt-3 text-xs text-neutral-500">
            Savings you add here are tracked separately from your Finances,
            so they won&apos;t change your profit figures.
          </p>
        </section>
      )}

      {goals.length === 0 ? (
        <section className="rounded-xl border border-dashed border-neutral-800 bg-[#161616] p-10 text-center">
          <Camera size={28} className="mx-auto text-neutral-600" />
          <h2 className="mt-4 font-semibold">No goals yet</h2>
          <p className="mx-auto mt-2 max-w-sm text-sm text-neutral-500">
            Add the camera body, lens or laptop you&apos;re saving for and
            track every deposit toward it.
          </p>
          <button
            onClick={() => setModal({ type: 'goal' })}
            className="mt-5 rounded-lg bg-white px-4 py-3 text-sm font-medium text-black hover:bg-neutral-200"
          >
            Add your first goal
          </button>
        </section>
      ) : (
        <>
          <div className="grid gap-5 xl:grid-cols-2">
            {activeGoals.map((goal) => (
              <GoalCard
                key={goal.id}
                goal={goal}
                onAddSavings={(g) => setModal({ type: 'contribution', goal: g })}
                onEdit={(g) => setModal({ type: 'goal', goal: g })}
                onDelete={handleDelete}
                onPurchase={(g, saved) => setModal({ type: 'purchase', goal: g, saved })}
                onReopen={(g) => reopenGoal(g.id)}
                onRemoveContribution={handleRemoveContribution}
              />
            ))}
          </div>

          {doneGoals.length > 0 && (
            <div className="space-y-4">
              <h2 className="text-lg font-semibold">Purchased</h2>

              <div className="grid gap-5 xl:grid-cols-2">
                {doneGoals.map((goal) => (
                  <GoalCard
                    key={goal.id}
                    goal={goal}
                    onAddSavings={() => {}}
                    onEdit={(g) => setModal({ type: 'goal', goal: g })}
                    onDelete={handleDelete}
                    onPurchase={() => {}}
                    onReopen={(g) => reopenGoal(g.id)}
                    onRemoveContribution={handleRemoveContribution}
                  />
                ))}
              </div>
            </div>
          )}
        </>
      )}

      {modal?.type === 'goal' && (
        <GoalForm
          goal={modal.goal}
          onClose={() => setModal(null)}
          onSubmit={(data) => {
            if (modal.goal) editGoal(modal.goal.id, data)
            else addGoal(data)

            setModal(null)
          }}
        />
      )}

      {modal?.type === 'contribution' && (
        <ContributionForm
          goal={modal.goal}
          defaultAmount={modal.amount || ''}
          onClose={() => setModal(null)}
          onSubmit={(data) => {
            addContribution(modal.goal.id, data)
            setModal(null)
          }}
        />
      )}

      {modal?.type === 'purchase' && (
        <PurchaseForm
          goal={modal.goal}
          saved={modal.saved}
          onClose={() => setModal(null)}
          onSubmit={(data) => {
            purchaseGoal(modal.goal.id, data)
            setModal(null)
          }}
        />
      )}

    </div>
  )
}
