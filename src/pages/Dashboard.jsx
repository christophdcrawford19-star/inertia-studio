
import {
  Wallet,
  TrendingDown,
  TrendingUp,
  Clock,
  Plus,
} from 'lucide-react'

import { Link } from 'react-router-dom'
import StatCard from '../components/dashboard/StatCard'
import { formatCurrency } from '../lib/formatCurrency'
import RevenueChart from '../components/dashboard/RevenueChart'
import UpcomingBookings from '../components/dashboard/UpcomingBookings'
import EquipmentGoals from '../components/dashboard/EquipmentGoals'
import RecentTransactions from '../components/dashboard/RecentTransactions'
import QuickActions from '../components/dashboard/QuickActions'

export default function Dashboard() {

  // Temporary sample data
  const revenue = 185000
  const expenses = 42000
  const outstanding = 35000
  const profit = revenue - expenses

  const stats = [
    {
      title: 'Total Revenue',
      value: formatCurrency(revenue),
      description: 'Income received this month',
      icon: Wallet,
    },
    {
      title: 'Total Expenses',
      value: formatCurrency(expenses),
      description: 'Business expenses this month',
      icon: TrendingDown,
    },
    {
      title: 'Net Profit',
      value: formatCurrency(profit),
      description: 'Revenue minus expenses',
      icon: TrendingUp,
      valueColor: 'text-emerald-400',
    },
    {
      title: 'Outstanding Payments',
      value: formatCurrency(outstanding),
      description: 'Payments awaiting collection',
      icon: Clock,
      valueColor: 'text-amber-400',
    },
  ]

  return (
    <div className="space-y-8">

      {/* Dashboard heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>
          <p className="mb-2 text-sm text-neutral-500">
            {new Date().toLocaleDateString('en-GB', {
              weekday: 'long',
              day: 'numeric',
              month: 'long',
              year: 'numeric',
            })}
          </p>

          <h1 className="text-3xl font-semibold tracking-tight">
            Welcome back.
          </h1>

          <p className="mt-2 text-sm text-neutral-400">
            Here's what's happening with your business.
          </p>
        </div>

        <Link
          to="/bookings?action=new"
          className="flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-black transition-colors hover:bg-neutral-200"
        >
          <Plus size={18} />
          New Booking
        </Link>

      </div>

      {/* Financial overview */}
      <section>

        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-lg font-medium">
            Financial Overview
          </h2>

          <span className="text-xs text-neutral-500">
            This month · GYD
          </span>
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {stats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </div>

      </section>

      {/* Quick actions */}
      <QuickActions />

      {/* Financial analytics */}
      <RevenueChart />

      {/* Bookings and equipment goals */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <UpcomingBookings />
        <EquipmentGoals />
      </div>

      {/* Recent transactions */}
      <RecentTransactions />

    </div>
  )
}
