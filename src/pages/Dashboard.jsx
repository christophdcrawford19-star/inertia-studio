
import {
  Plus,
  Wallet,
  Banknote,
  Clock,
  CalendarDays,
} from 'lucide-react'

import { Link } from 'react-router-dom'

import useBookings from '../hooks/useBookings'

import { formatCurrency } from '../lib/formatCurrency'
import { getDashboardAnalytics } from '../lib/dashboardAnalytics'

import QuickActions from '../components/dashboard/QuickActions'
import UpcomingBookings from '../components/dashboard/UpcomingBookings'
import EquipmentGoals from '../components/dashboard/EquipmentGoals'
import ProductionOverview from '../components/dashboard/ProductionOverview'
import DeliveryDeadlines from '../components/dashboard/DeliveryDeadlines'

function DashboardStat({
  title,
  value,
  description,
  icon: Icon,
  color = 'text-white',
}) {
  return (
    <div className="min-w-0 rounded-xl border border-neutral-800 bg-[#161616] p-4 md:p-5">

      <div className="flex items-center justify-between gap-2">

        <p className="text-xs text-neutral-400 sm:text-sm">
          {title}
        </p>

        <Icon
          size={19}
          className="shrink-0 text-neutral-500"
        />

      </div>

      <p className={`mt-4 break-words text-xl font-semibold tracking-tight md:text-2xl ${color}`}>
        {value}
      </p>

      <p className="mt-2 text-xs text-neutral-500">
        {description}
      </p>

    </div>
  )
}

export default function Dashboard() {
  const { bookings } = useBookings()

  const analytics = getDashboardAnalytics(bookings)

  const currentDate = new Date().toLocaleDateString(
    'en-GB',
    {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    }
  )

  const stats = [
    {
      title: 'Total Booking Value',
      value: formatCurrency(
        analytics.totalBookingValue
      ),
      description: 'All non-cancelled bookings',
      icon: Wallet,
    },
    {
      title: 'Payments Received',
      value: formatCurrency(
        analytics.totalReceived
      ),
      description: 'Recorded booking payments',
      icon: Banknote,
      color: 'text-emerald-400',
    },
    {
      title: 'Outstanding Payments',
      value: formatCurrency(
        analytics.totalOutstanding
      ),
      description: 'Remaining client balances',
      icon: Clock,
      color: 'text-amber-400',
    },
    {
      title: 'Upcoming Sessions',
      value: analytics.upcomingBookings.length,
      description: 'Confirmed and pending sessions',
      icon: CalendarDays,
    },
  ]

  return (
    <div className="min-w-0 space-y-6">

      {/* Dashboard heading */}
      <div className="flex flex-wrap items-center justify-between gap-4">

        <div>

          <p className="mb-2 text-xs text-neutral-500">
            {currentDate}
          </p>

          <h1 className="text-3xl font-semibold tracking-tight">
            Dashboard
          </h1>

          <p className="mt-2 text-sm text-neutral-400">
            Your photography business at a glance.
          </p>

        </div>

        <Link
          to="/bookings?action=new"
          className="flex items-center gap-2 rounded-lg bg-white px-4 py-3 text-sm font-medium text-black hover:bg-neutral-200"
        >

          <Plus size={18} />

          New Booking

        </Link>

      </div>

      {/* Live booking statistics */}
      <div className="grid grid-cols-2 gap-3 xl:grid-cols-4">

        {stats.map((stat) => (
          <DashboardStat
            key={stat.title}
            {...stat}
          />
        ))}

      </div>

      {/* Quick actions */}
      <QuickActions />

      {/* Scheduling and production */}
      <div className="grid gap-5 xl:grid-cols-2">

        <UpcomingBookings
          bookings={analytics.upcomingBookings}
        />

        <ProductionOverview
          workflow={analytics.workflow}
        />

      </div>

      {/* Deadlines and equipment */}
      <div className="grid gap-5 xl:grid-cols-2">

        <DeliveryDeadlines
          deadlines={analytics.deliveryDeadlines}
        />

        <div className="min-w-0 space-y-2">

          <EquipmentGoals />

          <p className="text-xs text-neutral-500">
            Preview data — equipment tracking
            will be connected in a later phase.
          </p>

        </div>

      </div>

      {/* Financial module placeholder */}
      <section className="rounded-xl border border-dashed border-neutral-800 bg-[#161616] p-6">

        <div className="flex items-start gap-4">

          <div className="rounded-lg bg-neutral-800 p-3">

            <Wallet
              size={22}
              className="text-neutral-400"
            />

          </div>

          <div>

            <h2 className="font-semibold">
              Financial Overview
            </h2>

            <p className="mt-2 max-w-xl text-sm leading-relaxed text-neutral-500">
              Revenue trends, expenses, net profit
              and recent transactions will appear
              here once the financial management
              module is connected.
            </p>

          </div>

        </div>

      </section>

    </div>
  )
}
