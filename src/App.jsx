import Bookings from './pages/Bookings'
import {
  BrowserRouter,
  Routes,
  Route,
} from 'react-router-dom'

import MainLayout from './layouts/MainLayout'
import Dashboard from './pages/Dashboard'
import Clients from './pages/Clients'

function Placeholder({ title }) {
  return (
    <div>
      <h1 className="text-3xl font-semibold tracking-tight">
        {title}
      </h1>

      <p className="mt-2 text-neutral-400">
        This module is currently under development.
      </p>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>

        <Route element={<MainLayout />}>

          <Route index element={<Dashboard />} />

          <Route path="bookings" element={<Bookings />} />

          <Route path="clients"
            element={<Placeholder title="Clients" />} />

          <Route path="finances"
            element={<Placeholder title="Finances" />} />

          <Route path="pricing"
            element={<Placeholder title="Pricing Calculator" />} />

          <Route path="equipment"
            element={<Placeholder title="Equipment Investments" />} />

          <Route path="galleries"
            element={<Placeholder title="Galleries" />} />

          <Route path="settings"
            element={<Placeholder title="Settings" />} />

          <Route path="*"
            element={<Placeholder title="Page not found" />} />

        </Route>

      </Routes>
    </BrowserRouter>
  )
}

export default App
