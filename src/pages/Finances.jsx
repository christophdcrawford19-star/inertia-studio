
import { useState } from 'react'

import {
  Plus,
  Search,
  ArrowDownLeft,
  ArrowUpRight,
  Pencil,
  Trash2,
  TrendingUp,
  TrendingDown,
  Wallet,
  Download,
} from 'lucide-react'

import useTransactions from '../hooks/useTransactions'
import useBookings from '../hooks/useBookings'

import TransactionForm from '../components/finances/TransactionForm'

import { formatCurrency } from '../lib/formatCurrency'
import { getTodayKey } from '../lib/dashboardAnalytics'
import { downloadTransactionsCsv } from '../lib/backup'

import {
  getMonthKey,
  getCurrentMonthKey,
  formatMonthLabel,
  getMonthTotals,
  getExpenseBreakdown,
  getUnloggedBookingPayments,
} from '../lib/financeAnalytics'

const filterClass =
  'min-w-0 rounded-lg border border-neutral-800 bg-[#161616] px-3 py-3 text-sm text-neutral-300 outline-none focus:border-neutral-500'

function SummaryCard({ title, value, icon: Icon, color = 'text-white', hint }) {
  return (
    <div className="min-w-0 rounded-xl border border-neutral-800 bg-[#161616] p-4 md:p-5">
      <div className="flex items-center justify-between gap-2">
        <p className="text-xs text-neutral-400 sm:text-sm">{title}</p>
        <Icon size={18} className="shrink-0 text-neutral-500" />
      </div>

      <p className={`mt-3 break-words text-xl font-semibold md:text-2xl ${color}`}>
        {value}
      </p>

      {hint && <p className="mt-2 text-xs text-neutral-500">{hint}</p>}
    </div>
  )
}

export default function Finances() {
  const {
    transactions,
    addTransaction,
    editTransaction,
    removeTransaction,
  } = useTransactions()

  const { bookings } = useBookings()

  const [formState, setFormState] = useState(null)
  const [search, setSearch] = useState('')
  const [typeFilter, setTypeFilter] = useState('all')
  const [monthFilter, setMonthFilter] = useState('all')

  const currentMonth = getCurrentMonthKey()
  const thisMonth = getMonthTotals(transactions, currentMonth)
  const allTime = getMonthTotals(transactions)

  const months = [
    ...new Set([
      currentMonth,
      ...transactions.map((item) => getMonthKey(item.date)),
    ]),
  ].sort().reverse()

  const filtered = transactions.filter((item) => {
    if (typeFilter !== 'all' && item.type !== typeFilter) return false
    if (monthFilter !== 'all' && getMonthKey(item.date) !== monthFilter) return false

    const term = search.trim().toLowerCase()

    if (!term) return true

    return [item.title, item.category, item.notes]
      .join(' ')
      .toLowerCase()
      .includes(term)
  })

  const scopeMonth = monthFilter === 'all' ? null : monthFilter
  const breakdown = getExpenseBreakdown(transactions, scopeMonth)
  const breakdownTotal = breakdown.reduce((total, item) => total + item.amount, 0)

  const unlogged = getUnloggedBookingPayments(bookings, transactions)

  function handleSubmit(data) {
    if (formState?.transaction) {
      editTransaction(formState.transaction.id, data)
    } else {
      addTransaction(data)
    }

    setFormState(null)
  }

  function handleDelete(transaction) {
    if (window.confirm(`Delete "${transaction.title}"?`)) {
      removeTransaction(transaction.id)
    }
  }

  function logBookingPayment({ booking, amount }) {
    addTransaction({
      type: 'income',
      title: booking.eventName || booking.clientName || 'Booking payment',
      category: 'Booking payment',
      amount,
      date: getTodayKey(),
      method: 'Cash',
      bookingId: booking.id,
      notes: booking.clientName ? `Client: ${booking.clientName}` : '',
    })
  }

  return (
    <div className="min-w-0 space-y-6">

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-semibold tracking-tight">Finances</h1>
          <p className="mt-2 text-sm text-neutral-400">
            Track income and expenses across the business.
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => downloadTransactionsCsv(transactions)}
            disabled={transactions.length === 0}
            className="flex items-center gap-2 rounded-lg border border-neutral-700 px-4 py-3 text-sm text-neutral-300 hover:bg-neutral-800 disabled:opacity-40"
          >
            <Download size={16} />
            <span className="hidden sm:inline">Export CSV</span>
          </button>

          <button
            onClick={() => setFormState({ transaction: null })}
            className="flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-black hover:bg-neutral-200"
          >
            <Plus size={18} />
            Add transaction
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">
        <SummaryCard
          title="Income this month"
          value={formatCurrency(thisMonth.income)}
          icon={TrendingUp}
          color="text-emerald-400"
          hint={formatMonthLabel(currentMonth)}
        />
        <SummaryCard
          title="Expenses this month"
          value={formatCurrency(thisMonth.expenses)}
          icon={TrendingDown}
          color="text-red-400"
          hint={formatMonthLabel(currentMonth)}
        />
        <SummaryCard
          title="Net profit this month"
          value={formatCurrency(thisMonth.profit)}
          icon={Wallet}
          color={thisMonth.profit >= 0 ? 'text-white' : 'text-red-400'}
          hint="Income minus expenses"
        />
        <SummaryCard
          title="All-time profit"
          value={formatCurrency(allTime.profit)}
          icon={Wallet}
          color={allTime.profit >= 0 ? 'text-emerald-400' : 'text-red-400'}
          hint={`${transactions.length} transactions logged`}
        />
      </div>

      {unlogged.length > 0 && (
        <section className="rounded-xl border border-amber-500/30 bg-amber-500/5 p-5">
          <h2 className="font-semibold text-amber-300">
            Booking payments not yet in your finances
          </h2>

          <p className="mt-1 text-sm text-neutral-400">
            These payments are recorded on bookings but not logged as income.
            Logging one dates it today; edit the date afterwards if needed.
          </p>

          <div className="mt-4 divide-y divide-neutral-800">
            {unlogged.map((item) => (
              <div
                key={item.booking.id}
                className="flex items-center justify-between gap-3 py-3"
              >
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium">
                    {item.booking.eventName || item.booking.clientName}
                  </p>
                  <p className="text-xs text-neutral-500">
                    {item.booking.clientName}
                  </p>
                </div>

                <button
                  onClick={() => logBookingPayment(item)}
                  className="shrink-0 rounded-lg border border-neutral-700 px-3 py-2 text-xs text-neutral-200 hover:bg-neutral-800"
                >
                  Log {formatCurrency(item.amount)}
                </button>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="grid gap-5 xl:grid-cols-3">

        <section className="min-w-0 rounded-xl border border-neutral-800 bg-[#161616] p-5 md:p-6 xl:col-span-2">

          <div className="flex flex-wrap gap-3">
            <div className="relative min-w-[180px] flex-1">
              <Search
                size={16}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
              />
              <input
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Search transactions"
                aria-label="Search transactions"
                className={`${filterClass} w-full pl-9`}
              />
            </div>

            <select
              aria-label="Type"
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className={filterClass}
            >
              <option value="all">All types</option>
              <option value="income">Income</option>
              <option value="expense">Expenses</option>
            </select>

            <select
              aria-label="Month"
              value={monthFilter}
              onChange={(e) => setMonthFilter(e.target.value)}
              className={filterClass}
            >
              <option value="all">All time</option>
              {months.map((key) => (
                <option key={key} value={key}>
                  {formatMonthLabel(key)}
                </option>
              ))}
            </select>
          </div>

          {filtered.length === 0 ? (
            <p className="py-12 text-center text-sm text-neutral-500">
              {transactions.length === 0
                ? 'No transactions yet. Add your first payment or expense to get started.'
                : 'No transactions match these filters.'}
            </p>
          ) : (
            <div className="mt-4 divide-y divide-neutral-800">
              {filtered.map((item) => {
                const isIncome = item.type === 'income'
                const Icon = isIncome ? ArrowDownLeft : ArrowUpRight

                const date = new Date(`${item.date}T00:00:00`)
                  .toLocaleDateString('en-GB', {
                    day: 'numeric',
                    month: 'short',
                    year: 'numeric',
                  })

                return (
                  <div key={item.id} className="flex items-center gap-3 py-4">
                    <div className={`shrink-0 rounded-lg p-3 ${
                      isIncome ? 'bg-emerald-500/10' : 'bg-red-500/10'
                    }`}>
                      <Icon
                        size={20}
                        className={isIncome ? 'text-emerald-400' : 'text-red-400'}
                      />
                    </div>

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-medium">{item.title}</h3>
                      <p className="mt-1 truncate text-xs text-neutral-500">
                        {item.category} · {date}
                      </p>
                    </div>

                    <span className={`shrink-0 text-sm font-semibold ${
                      isIncome ? 'text-emerald-400' : 'text-red-400'
                    }`}>
                      {isIncome ? '+' : '−'}{formatCurrency(item.amount)}
                    </span>

                    <div className="flex shrink-0">
                      <button
                        onClick={() => setFormState({ transaction: item })}
                        aria-label={`Edit ${item.title}`}
                        className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-800 hover:text-white"
                      >
                        <Pencil size={16} />
                      </button>
                      <button
                        onClick={() => handleDelete(item)}
                        aria-label={`Delete ${item.title}`}
                        className="rounded-lg p-2 text-neutral-500 hover:bg-neutral-800 hover:text-red-400"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </section>

        <section className="min-w-0 self-start rounded-xl border border-neutral-800 bg-[#161616] p-5 md:p-6">
          <h2 className="text-lg font-semibold">Where the money goes</h2>

          <p className="mt-1 text-sm text-neutral-500">
            Expenses by category · {scopeMonth ? formatMonthLabel(scopeMonth) : 'all time'}
          </p>

          {breakdown.length === 0 ? (
            <p className="mt-6 text-sm text-neutral-500">No expenses to show.</p>
          ) : (
            <div className="mt-5 space-y-4">
              {breakdown.map((item) => (
                <div key={item.category}>
                  <div className="flex items-center justify-between gap-3 text-sm">
                    <span className="truncate text-neutral-300">{item.category}</span>
                    <span className="shrink-0 text-neutral-400">
                      {formatCurrency(item.amount)}
                    </span>
                  </div>

                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-neutral-800">
                    <div
                      className="h-full rounded-full bg-amber-400"
                      style={{ width: `${(item.amount / breakdownTotal) * 100}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

      </div>

      {formState && (
        <TransactionForm
          transaction={formState.transaction}
          bookings={bookings.filter((b) => b.status !== 'Cancelled')}
          onClose={() => setFormState(null)}
          onSubmit={handleSubmit}
        />
      )}

    </div>
  )
}
