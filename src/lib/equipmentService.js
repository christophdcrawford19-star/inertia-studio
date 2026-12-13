
import { STORAGE_KEYS } from './constants'
import { readList, writeList } from './localStore'
import { createTransaction } from './transactionService'

const KEY = STORAGE_KEYS.EQUIPMENT

export function getGoals() {
  return readList(KEY)
}

export function getSaved(goal) {
  return (goal.contributions || []).reduce(
    (total, item) => total + Number(item.amount || 0),
    0
  )
}

function patchGoal(id, change) {
  const list = readList(KEY)

  writeList(
    KEY,
    list.map((goal) =>
      goal.id === id
        ? { ...goal, ...change(goal), updatedAt: new Date().toISOString() }
        : goal
    )
  )
}

export function createGoal(data) {
  const now = new Date().toISOString()

  const goal = {
    name: data.name,
    target: Number(data.target || 0),
    notes: data.notes || '',
    contributions: [],
    purchased: false,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  }

  writeList(KEY, [...readList(KEY), goal])

  return goal
}

export function updateGoal(id, updates) {
  patchGoal(id, () => ({
    name: updates.name,
    target: Number(updates.target || 0),
    notes: updates.notes || '',
  }))
}

export function deleteGoal(id) {
  writeList(KEY, readList(KEY).filter((goal) => goal.id !== id))
}

export function addContribution(goalId, data) {
  patchGoal(goalId, (goal) => ({
    contributions: [
      ...(goal.contributions || []),
      {
        id: crypto.randomUUID(),
        amount: Number(data.amount || 0),
        date: data.date,
        note: data.note || '',
      },
    ],
  }))
}

export function removeContribution(goalId, contributionId) {
  patchGoal(goalId, (goal) => ({
    contributions: (goal.contributions || []).filter(
      (item) => item.id !== contributionId
    ),
  }))
}

// Mark a goal as bought, optionally logging the purchase as an expense
export function purchaseGoal(id, { price, date, logExpense }) {
  const goal = readList(KEY).find((item) => item.id === id)

  if (!goal) throw new Error('Goal not found')

  patchGoal(id, () => ({
    purchased: true,
    purchasedAt: date,
    purchasePrice: Number(price || 0),
  }))

  if (logExpense && Number(price) > 0) {
    createTransaction({
      type: 'expense',
      title: goal.name,
      category: 'Equipment',
      amount: Number(price),
      date,
      method: 'Other',
      notes: 'Equipment purchase from savings goal',
    })
  }
}

export function reopenGoal(id) {
  patchGoal(id, () => ({
    purchased: false,
    purchasedAt: null,
    purchasePrice: null,
  }))
}
