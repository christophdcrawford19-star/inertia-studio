
import { Aperture, Bell, CircleUserRound } from 'lucide-react'

export default function Header() {
  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-neutral-800 bg-[#0d0d0d]/95 px-5 backdrop-blur md:px-8">

      <div className="flex items-center gap-2 md:hidden">
        <Aperture size={25} />
        <span className="font-semibold tracking-tight">
          inertia studio.
        </span>
      </div>

      <div className="hidden text-sm text-neutral-500 md:block">
        Inertia Visuals / Workspace
      </div>

      <div className="flex items-center gap-5">
        <Bell size={20} className="text-neutral-400" />
        <CircleUserRound size={26} className="text-neutral-400" />
      </div>

    </header>
  )
}
