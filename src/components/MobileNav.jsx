
import {
  LayoutDashboard,
  CalendarDays,
  Wallet,
  Calculator,
  Menu,
  Users,
  Camera,
  Images,
  Settings,
  X,
} from 'lucide-react'
import { NavLink } from 'react-router-dom'
import { useState } from 'react'

const navigation = [
  { name: 'Home', path: '/', icon: LayoutDashboard },
  { name: 'Bookings', path: '/bookings', icon: CalendarDays },
  { name: 'Finance', path: '/finances', icon: Wallet },
  { name: 'Pricing', path: '/pricing', icon: Calculator },
]

const moreNavigation = [
  { name: 'Clients', path: '/clients', icon: Users },
  { name: 'Equipment', path: '/equipment', icon: Camera },
  { name: 'Galleries', path: '/galleries', icon: Images },
  { name: 'Settings', path: '/settings', icon: Settings },
]

export default function MobileNav() {
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <div className="md:hidden">

      {menuOpen && (
        <div className="fixed inset-0 z-40 bg-black/70"
          onClick={() => setMenuOpen(false)}
        />
      )}

      {menuOpen && (
        <div className="fixed bottom-20 left-4 right-4 z-50 rounded-2xl border border-neutral-800 bg-[#181818] p-4">

          <div className="mb-4 flex items-center justify-between">
            <h2 className="font-semibold">Workspace</h2>
            <button
              aria-label="Close menu"
              onClick={() => setMenuOpen(false)}
            >
              <X size={20} />
            </button>
          </div>

          {moreNavigation.map(({ name, path, icon: Icon }) => (
            <NavLink
              key={name}
              to={path}
              onClick={() => setMenuOpen(false)}
              className="flex items-center gap-3 rounded-lg p-3 text-neutral-300 hover:bg-neutral-800"
            >
              <Icon size={20} />
              {name}
            </NavLink>
          ))}
        </div>
      )}

      <nav className="fixed bottom-0 left-0 right-0 z-50 flex justify-around border-t border-neutral-800 bg-[#111111] px-2 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))]">

        {navigation.map(({ name, path, icon: Icon }) => (
          <NavLink
            key={name}
            to={path}
            end={path === '/'}
            onClick={() => setMenuOpen(false)}
            className={({ isActive }) =>
              `flex flex-col items-center gap-1 text-[10px] ${
                isActive ? 'text-white' : 'text-neutral-500'
              }`
            }
          >
            <Icon size={22} strokeWidth={1.7} />
            {name}
          </NavLink>
        ))}

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-expanded={menuOpen}
          className="flex flex-col items-center gap-1 text-[10px] text-neutral-500"
        >
          <Menu size={22} />
          More
        </button>

      </nav>
    </div>
  )
}
