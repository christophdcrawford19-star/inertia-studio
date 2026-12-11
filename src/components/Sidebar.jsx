
import {
  Aperture,
  LayoutDashboard,
  CalendarDays,
  Users,
  Wallet,
  Calculator,
  Camera,
  Images,
  Settings,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navigation = [
  { name: 'Overview', path: '/', icon: LayoutDashboard },
  { name: 'Bookings', path: '/bookings', icon: CalendarDays },
  { name: 'Clients', path: '/clients', icon: Users },
  { name: 'Finances', path: '/finances', icon: Wallet },
  { name: 'Pricing', path: '/pricing', icon: Calculator },
  { name: 'Equipment', path: '/equipment', icon: Camera },
  { name: 'Galleries', path: '/galleries', icon: Images },
  { name: 'Settings', path: '/settings', icon: Settings },
]

export default function Sidebar() {
  return (
    <aside className="hidden md:flex fixed left-0 top-0 h-screen w-64 flex-col border-r border-neutral-800 bg-[#111111]">

      {/* Brand */}
      <div className="flex items-center gap-3 px-6 py-8">
        <Aperture size={30} />

        <div>
          <h1 className="text-lg font-semibold tracking-tight">
            inertia studio.
          </h1>
          <p className="text-xs text-neutral-500">
            Business workspace
          </p>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-4">
        <p className="mb-3 px-3 text-[10px] font-semibold uppercase tracking-widest text-neutral-500">
          Workspace
        </p>

        <nav className="space-y-1">
          {navigation.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={name}
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                `flex items-center gap-3 rounded-lg px-3 py-3 text-sm transition-colors ${
                  isActive
                    ? 'bg-neutral-800 text-white'
                    : 'text-neutral-400 hover:bg-neutral-900 hover:text-white'
                }`
              }
            >
              <Icon size={19} strokeWidth={1.7} />
              <span>{name}</span>
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Footer */}
      <div className="mt-auto border-t border-neutral-800 p-6">
        <p className="text-sm font-medium">
          Inertia Visuals
        </p>
        <p className="mt-1 text-xs text-neutral-500">
          Studio v1.0
        </p>
      </div>

    </aside>
  )
}
