
import { Outlet } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import MobileNav from '../components/MobileNav'

export default function MainLayout() {
  return (
    <div className="min-h-screen bg-[#0d0d0d]">

      <Sidebar />

      <div className="md:ml-64">

        <Header />

        <main className="p-5 pb-28 md:p-8">
          <Outlet />
        </main>

      </div>

      <MobileNav />

    </div>
  )
}
