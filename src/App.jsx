import { useState } from 'react'
import Sidebar from './components/Sidebar'
import TopNavbar from './components/TopNavbar'
import Dashboard from './pages/Dashboard'

function App() {
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [activeNav, setActiveNav] = useState('vulnerabilities')

  return (
    <div className="flex h-screen bg-slate-950 overflow-hidden">
      <Sidebar
        open={sidebarOpen}
        activeNav={activeNav}
        onNavChange={setActiveNav}
        onClose={() => setSidebarOpen(false)}
      />

      {/* Overlay for mobile */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 bg-black/60 z-20 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopNavbar onMenuToggle={() => setSidebarOpen(!sidebarOpen)} />
        <main className="flex-1 overflow-y-auto">
          <Dashboard />
        </main>
      </div>
    </div>
  )
}

export default App
