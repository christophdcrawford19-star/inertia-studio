
import {
  CalendarPlus,
  UserPlus,
  ArrowDownLeft,
  ArrowUpRight,
  Calculator,
  Camera,
  Zap,
} from 'lucide-react'

import { Link } from 'react-router-dom'

const actions = [
  {
    title: 'New Booking',
    description: 'Schedule a photoshoot',
    icon: CalendarPlus,
    path: '/bookings?action=new',
  },
  {
    title: 'Add Client',
    description: 'Register a new client',
    icon: UserPlus,
    path: '/clients?action=new',
  },
  {
    title: 'Record Income',
    description: 'Log a payment',
    icon: ArrowDownLeft,
    path: '/finances?action=income',
  },
  {
    title: 'Record Expense',
    description: 'Log business spending',
    icon: ArrowUpRight,
    path: '/finances?action=expense',
  },
  {
    title: 'Calculate Price',
    description: 'Prepare a quotation',
    icon: Calculator,
    path: '/pricing',
  },
  {
    title: 'Equipment Goal',
    description: 'Plan your next upgrade',
    icon: Camera,
    path: '/equipment?action=new',
  },
]

export default function QuickActions() {
  return (
    <section className="rounded-xl border border-neutral-800 bg-[#161616] p-5 md:p-6">

      <div className="flex items-center justify-between">

        <h2 className="text-lg font-semibold">
          Quick Actions
        </h2>

        <Zap
          size={20}
          className="text-neutral-500"
        />

      </div>

      <p className="mt-1 text-sm text-neutral-500">
        Manage your business more efficiently.
      </p>

      <div className="mt-6 grid grid-cols-2 gap-3 xl:grid-cols-3">

        {actions.map(({ title, description, icon: Icon, path }) => (

          <Link
            key={title}
            to={path}
            className="group flex flex-col items-start gap-3 rounded-xl border border-neutral-800 p-4 transition-all hover:border-neutral-600 hover:bg-neutral-800/50"
          >

            <div className="rounded-lg bg-neutral-800 p-2 transition-colors group-hover:bg-neutral-700">

              <Icon
                size={20}
                strokeWidth={1.7}
                className="text-neutral-300"
              />

            </div>

            <div>
              <h3 className="text-sm font-medium">
                {title}
              </h3>

              <p className="mt-1 text-xs leading-relaxed text-neutral-500">
                {description}
              </p>
            </div>

          </Link>

        ))}

      </div>

    </section>
  )
}
