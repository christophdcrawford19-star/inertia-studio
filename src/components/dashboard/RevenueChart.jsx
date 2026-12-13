
import { useState } from 'react'

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from 'recharts'

import useTransactions from '../../hooks/useTransactions'
import { getMonthlySeries } from '../../lib/financeAnalytics'
import { formatCurrency } from '../../lib/formatCurrency'

export default function RevenueChart() {
  const [period, setPeriod] = useState('6')
  const [mode, setMode] = useState('overview')

  const { transactions } = useTransactions()

  const data = getMonthlySeries(transactions, Number(period))

  const revenue = data.reduce(
    (total, item) => total + item.revenue, 0
  )

  const expenses = data.reduce(
    (total, item) => total + item.expenses, 0
  )

  const profit = revenue - expenses

  return (
    <section className="min-w-0 rounded-xl border border-neutral-800 bg-[#161616] p-5 md:p-6">

      {/* Chart heading */}
      <div className="flex flex-wrap items-start justify-between gap-4">

        <div>
          <h2 className="text-lg font-semibold">
            Financial Performance
          </h2>

          <p className="mt-1 text-sm text-neutral-500">
            Track your business income and expenditure.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">

          <select
            aria-label="Chart type"
            value={mode}
            onChange={(e) => setMode(e.target.value)}
            className="rounded-lg border border-neutral-700 bg-[#202020] px-3 py-2 text-xs text-neutral-300"
          >
            <option value="overview">
              Revenue & Expenses
            </option>

            <option value="profit">
              Net Profit
            </option>
          </select>

          <select
            aria-label="Time period"
            value={period}
            onChange={(e) => setPeriod(e.target.value)}
            className="rounded-lg border border-neutral-700 bg-[#202020] px-3 py-2 text-xs text-neutral-300"
          >
            <option value="3">Last 3 months</option>
            <option value="6">Last 6 months</option>
            <option value="12">Last 12 months</option>
          </select>

        </div>
      </div>

      {/* Financial totals */}
      <div className="my-6 grid grid-cols-1 gap-4 sm:grid-cols-3">

        <div>
          <p className="text-xs text-neutral-500">
            Revenue
          </p>
          <p className="mt-1 text-xl font-semibold">
            {formatCurrency(revenue)}
          </p>
        </div>

        <div>
          <p className="text-xs text-neutral-500">
            Expenses
          </p>
          <p className="mt-1 text-xl font-semibold">
            {formatCurrency(expenses)}
          </p>
        </div>

        <div>
          <p className="text-xs text-neutral-500">
            Net Profit
          </p>
          <p className={`mt-1 text-xl font-semibold ${
            profit >= 0
              ? 'text-emerald-400'
              : 'text-red-400'
          }`}>
            {formatCurrency(profit)}
          </p>
        </div>

      </div>

      {/* Interactive chart */}
      <div className="h-[300px] w-full min-w-0">

        <ResponsiveContainer width="100%" height="100%">

          <AreaChart
            data={data}
            margin={{ top: 10, right: 10, left: 0, bottom: 0 }}
          >

            <defs>
              <linearGradient id="revenueGradient"
                x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#34d399"
                  stopOpacity={0.25} />
                <stop offset="95%" stopColor="#34d399"
                  stopOpacity={0} />
              </linearGradient>

              <linearGradient id="expenseGradient"
                x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b"
                  stopOpacity={0.2} />
                <stop offset="95%" stopColor="#f59e0b"
                  stopOpacity={0} />
              </linearGradient>

              <linearGradient id="profitGradient"
                x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#60a5fa"
                  stopOpacity={0.25} />
                <stop offset="95%" stopColor="#60a5fa"
                  stopOpacity={0} />
              </linearGradient>
            </defs>

            <CartesianGrid
              stroke="#292929"
              strokeDasharray="3 3"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              stroke="#737373"
              tick={{ fontSize: 12 }}
              axisLine={false}
              tickLine={false}
            />

            <YAxis
              stroke="#737373"
              tick={{ fontSize: 11 }}
              tickFormatter={(value) =>
                Math.abs(value) >= 1000 ? `${value / 1000}k` : value
              }
              axisLine={false}
              tickLine={false}
              width={45}
            />

            <Tooltip
              formatter={(value) => formatCurrency(value)}
              contentStyle={{
                backgroundColor: '#202020',
                border: '1px solid #404040',
                borderRadius: '10px',
                color: '#ffffff',
              }}
              labelStyle={{ color: '#a3a3a3' }}
            />

            <Legend
              wrapperStyle={{ fontSize: '12px' }}
            />

            {mode === 'overview' ? (
              <>
                <Area
                  type="monotone"
                  dataKey="revenue"
                  name="Revenue"
                  stroke="#34d399"
                  strokeWidth={2}
                  fill="url(#revenueGradient)"
                />

                <Area
                  type="monotone"
                  dataKey="expenses"
                  name="Expenses"
                  stroke="#f59e0b"
                  strokeWidth={2}
                  fill="url(#expenseGradient)"
                />
              </>
            ) : (
              <Area
                type="monotone"
                dataKey="profit"
                name="Net Profit"
                stroke="#60a5fa"
                strokeWidth={2}
                fill="url(#profitGradient)"
              />
            )}

          </AreaChart>

        </ResponsiveContainer>

      </div>

      <p className="mt-3 text-xs text-neutral-500">
        Based on the transactions you log in Finances · GYD
      </p>

    </section>
  )
}
