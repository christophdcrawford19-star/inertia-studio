
import {
  Wallet,
  ArrowDownLeft,
  ArrowUpRight,
  ArrowRight,
} from 'lucide-react'

import { Link } from 'react-router-dom'
import useTransactions from '../../hooks/useTransactions'
import { formatCurrency } from '../../lib/formatCurrency'

export default function RecentTransactions() {
  const { transactions } = useTransactions()
  const recentTransactions = transactions.slice(0, 5)

  return (
    <section className="rounded-xl border border-neutral-800 bg-[#161616] p-5 md:p-6">

      {/* Section heading */}
      <div className="flex items-center justify-between">

        <h2 className="text-lg font-semibold">
          Recent Transactions
        </h2>

        <Wallet
          size={20}
          className="text-neutral-500"
        />

      </div>

      <p className="mt-1 text-sm text-neutral-500">
        Your latest business income and expenses.
      </p>

      {/* Transaction list */}
      {recentTransactions.length === 0 && (
        <p className="mt-6 text-sm text-neutral-500">
          No transactions yet. Log income and expenses in Finances.
        </p>
      )}

      <div className="mt-6 divide-y divide-neutral-800">

        {recentTransactions.map((transaction) => {

          const isIncome = transaction.type === 'income'

          const Icon = isIncome
            ? ArrowDownLeft
            : ArrowUpRight

          const date = new Date(
            `${transaction.date}T00:00:00`
          ).toLocaleDateString('en-GB', {
            day: 'numeric',
            month: 'short',
          })

          return (
            <div
              key={transaction.id}
              className="flex items-center gap-3 py-4"
            >

              <div className={`shrink-0 rounded-lg p-3 ${
                isIncome
                  ? 'bg-emerald-500/10'
                  : 'bg-red-500/10'
              }`}>

                <Icon
                  size={20}
                  className={
                    isIncome
                      ? 'text-emerald-400'
                      : 'text-red-400'
                  }
                />

              </div>

              <div className="min-w-0 flex-1">

                <h3 className="truncate text-sm font-medium">
                  {transaction.title}
                </h3>

                <p className="mt-1 text-xs text-neutral-500">
                  {transaction.category} · {date}
                </p>

              </div>

              <span className={`shrink-0 text-sm font-semibold ${
                isIncome
                  ? 'text-emerald-400'
                  : 'text-red-400'
              }`}>

                {isIncome ? '+' : '−'}
                {formatCurrency(transaction.amount)}

              </span>

            </div>
          )
        })}

      </div>

      {/* Navigation */}
      <Link
        to="/finances"
        className="mt-4 flex items-center justify-center gap-2 rounded-lg border border-neutral-800 py-3 text-sm text-neutral-400 transition-colors hover:bg-neutral-800 hover:text-white"
      >
        View all transactions
        <ArrowRight size={16} />
      </Link>

    </section>
  )
}
