
import { getSaved } from './equipmentService'
import { getTodayKey } from './dashboardAnalytics'

export function getMonthKey(date) {
  return String(date || '').slice(0, 7)
}

export function getCurrentMonthKey() {
  return getTodayKey().slice(0, 7)
}

export function formatMonthLabel(key, options = { month: 'long', year: 'numeric' }) {
  const [year, month] = key.split('-').map(Number)

  return new Date(year, month - 1, 1).toLocaleDateString('en-GB', options)
}

export function getMonthTotals(transactions, monthKey = null) {
  const scoped = monthKey
    ? transactions.filter((item) => getMonthKey(item.date) === monthKey)
    : transactions

  const income = scoped
    .filter((item) => item.type === 'income')
    .reduce((total, item) => total + Number(item.amount || 0), 0)

  const expenses = scoped
    .filter((item) => item.type === 'expense')
    .reduce((total, item) => total + Number(item.amount || 0), 0)

  return { income, expenses, profit: income - expenses }
}

// Last `count` months ending with the current month
export function getMonthlySeries(transactions, count = 6) {
  const now = new Date()

  return Array.from({ length: count }, (_, index) => {
    const date = new Date(
      now.getFullYear(),
      now.getMonth() - (count - 1 - index),
      1
    )

    const key = [
      date.getFullYear(),
      String(date.getMonth() + 1).padStart(2, '0'),
    ].join('-')

    const { income, expenses, profit } = getMonthTotals(transactions, key)

    return {
      key,
      month: date.toLocaleDateString('en-GB', { month: 'short' }),
      revenue: income,
      expenses,
      profit,
    }
  })
}

export function getExpenseBreakdown(transactions, monthKey = null) {
  const totals = {}

  transactions
    .filter(
      (item) =>
        item.type === 'expense' &&
        (!monthKey || getMonthKey(item.date) === monthKey)
    )
    .forEach((item) => {
      const category = item.category || 'Other expense'
      totals[category] = (totals[category] || 0) + Number(item.amount || 0)
    })

  return Object.entries(totals)
    .map(([category, amount]) => ({ category, amount }))
    .sort((a, b) => b.amount - a.amount)
}

// Booking payments recorded on a booking but not yet logged as income
export function getUnloggedBookingPayments(bookings, transactions) {
  return bookings
    .filter((booking) => booking.status !== 'Cancelled')
    .map((booking) => {
      const logged = transactions
        .filter(
          (item) =>
            item.type === 'income' && item.bookingId === booking.id
        )
        .reduce((total, item) => total + Number(item.amount || 0), 0)

      return {
        booking,
        amount: Number(booking.amountPaid || 0) - logged,
      }
    })
    .filter((item) => item.amount > 0)
}

// Progress, pace and estimated completion for a savings goal
export function getGoalStats(goal) {
  const saved = getSaved(goal)
  const target = Number(goal.target || 0)
  const remaining = Math.max(0, target - saved)

  const progress = target > 0
    ? Math.min(100, Math.round((saved / target) * 100))
    : 0

  // Average monthly saving over the last 90 days
  const cutoff = new Date()
  cutoff.setDate(cutoff.getDate() - 90)

  const cutoffKey = [
    cutoff.getFullYear(),
    String(cutoff.getMonth() + 1).padStart(2, '0'),
    String(cutoff.getDate()).padStart(2, '0'),
  ].join('-')

  const recent = (goal.contributions || [])
    .filter((item) => item.date >= cutoffKey)
    .reduce((total, item) => total + Number(item.amount || 0), 0)

  const monthlyPace = recent / 3

  let eta = null

  if (remaining === 0 && target > 0) {
    eta = 'Fully funded'
  } else if (monthlyPace > 0) {
    const months = Math.ceil(remaining / monthlyPace)
    const date = new Date()
    date.setMonth(date.getMonth() + months)

    eta = date.toLocaleDateString('en-GB', {
      month: 'long',
      year: 'numeric',
    })
  }

  return { saved, target, remaining, progress, monthlyPace, eta }
}
