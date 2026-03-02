import { useState } from 'react'
import {
  Menu,
  Search,
  Bell,
  RefreshCw,
  ChevronDown,
  Wifi,
} from 'lucide-react'

const notifications = [
  { id: 1, text: 'New critical CVE detected', time: '2m ago', dot: 'bg-red-500' },
  { id: 2, text: 'Scan completed on prod-server-01', time: '18m ago', dot: 'bg-emerald-500' },
  { id: 3, text: 'Patch applied to db-server-02', time: '1h ago', dot: 'bg-cyan-500' },
]

export default function TopNavbar({ onMenuToggle }) {
  const [searchValue, setSearchValue] = useState('')
  const [showNotifications, setShowNotifications] = useState(false)
  const [showUser, setShowUser] = useState(false)
  const [scanning, setScanning] = useState(false)

  const handleScan = () => {
    setScanning(true)
    setTimeout(() => setScanning(false), 2000)
  }

  return (
    <header className="h-16 bg-slate-900 border-b border-slate-800 flex items-center px-4 gap-3 flex-shrink-0 relative z-10">
      {/* Mobile menu toggle */}
      <button
        onClick={onMenuToggle}
        className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
      >
        <Menu style={{ width: '20px', height: '20px' }} />
      </button>

      {/* Breadcrumb */}
      <div className="hidden sm:flex items-center gap-2 text-sm">
        <span className="text-slate-500">Security</span>
        <span className="text-slate-700">/</span>
        <span className="text-slate-100 font-medium">Vulnerabilities</span>
      </div>

      {/* Live indicator */}
      <div className="hidden md:flex items-center gap-1.5 ml-2 px-2.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20">
        <span className="relative flex h-2 w-2">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
          <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
        </span>
        <span className="text-xs text-emerald-400 font-medium">Live</span>
      </div>

      {/* Spacer */}
      <div className="flex-1" />

      {/* Search */}
      <div className="relative hidden sm:flex items-center">
        <Search
          style={{ width: '15px', height: '15px' }}
          className="absolute left-3 text-slate-500 pointer-events-none"
        />
        <input
          type="text"
          placeholder="Search vulnerabilities..."
          value={searchValue}
          onChange={(e) => setSearchValue(e.target.value)}
          className="w-52 lg:w-64 pl-9 pr-4 py-1.5 bg-slate-800 border border-slate-700 rounded-lg text-sm text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500/60 focus:bg-slate-800 transition-colors"
        />
      </div>

      {/* Scan button */}
      <button
        onClick={handleScan}
        className={`hidden md:flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium border transition-all duration-200
          ${scanning
            ? 'bg-cyan-500/20 text-cyan-400 border-cyan-500/40'
            : 'text-slate-400 border-slate-700 hover:border-slate-500 hover:text-slate-200'
          }`}
      >
        <RefreshCw
          style={{ width: '14px', height: '14px' }}
          className={scanning ? 'animate-spin' : ''}
        />
        {scanning ? 'Scanning...' : 'Run Scan'}
      </button>

      {/* Notifications */}
      <div className="relative">
        <button
          onClick={() => { setShowNotifications(!showNotifications); setShowUser(false) }}
          className="relative p-2 rounded-lg text-slate-400 hover:text-slate-100 hover:bg-slate-800 transition-colors"
        >
          <Bell style={{ width: '18px', height: '18px' }} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-red-500 rounded-full ring-2 ring-slate-900" />
        </button>

        {showNotifications && (
          <div className="absolute right-0 top-12 w-72 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-50">
            <div className="flex items-center justify-between px-4 py-3 border-b border-slate-800">
              <p className="text-sm font-semibold text-slate-100">Notifications</p>
              <span className="text-xs text-cyan-400 cursor-pointer hover:text-cyan-300">Mark all read</span>
            </div>
            <div className="divide-y divide-slate-800">
              {notifications.map((n) => (
                <div key={n.id} className="flex items-start gap-3 px-4 py-3 hover:bg-slate-800/60 cursor-pointer transition-colors">
                  <span className={`mt-1.5 w-2 h-2 rounded-full flex-shrink-0 ${n.dot}`} />
                  <div className="min-w-0">
                    <p className="text-xs text-slate-200 leading-relaxed">{n.text}</p>
                    <p className="text-xs text-slate-500 mt-0.5">{n.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="px-4 py-2.5 border-t border-slate-800">
              <p className="text-xs text-center text-slate-500 hover:text-slate-300 cursor-pointer">View all notifications</p>
            </div>
          </div>
        )}
      </div>

      {/* User Menu */}
      <div className="relative">
        <button
          onClick={() => { setShowUser(!showUser); setShowNotifications(false) }}
          className="flex items-center gap-2 pl-1 pr-2 py-1 rounded-lg hover:bg-slate-800 transition-colors"
        >
          <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-xs font-bold text-white">
            A
          </div>
          <span className="hidden sm:block text-sm text-slate-300 font-medium">Admin</span>
          <ChevronDown style={{ width: '14px', height: '14px' }} className="hidden sm:block text-slate-500" />
        </button>

        {showUser && (
          <div className="absolute right-0 top-12 w-48 bg-slate-900 border border-slate-700 rounded-xl shadow-2xl overflow-hidden z-50">
            <div className="px-4 py-3 border-b border-slate-800">
              <p className="text-sm font-semibold text-slate-100">Admin User</p>
              <p className="text-xs text-slate-500">admin@cybershield.io</p>
            </div>
            {['Profile', 'Preferences', 'API Keys', 'Sign Out'].map((item) => (
              <button
                key={item}
                className={`w-full text-left px-4 py-2.5 text-sm transition-colors hover:bg-slate-800 ${item === 'Sign Out' ? 'text-red-400 border-t border-slate-800 mt-0' : 'text-slate-300'}`}
              >
                {item}
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Click outside to close dropdowns */}
      {(showNotifications || showUser) && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => { setShowNotifications(false); setShowUser(false) }}
        />
      )}
    </header>
  )
}
