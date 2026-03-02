import {
  Shield,
  LayoutDashboard,
  Bug,
  Server,
  BarChart2,
  Radar,
  Settings,
  ChevronLeft,
  ChevronRight,
  Lock,
} from 'lucide-react'
import { useState } from 'react'

const navItems = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'vulnerabilities', label: 'Vulnerabilities', icon: Bug },
  { id: 'assets', label: 'Assets', icon: Server },
  { id: 'reports', label: 'Reports', icon: BarChart2 },
  { id: 'threat-intel', label: 'Threat Intel', icon: Radar },
]

const bottomItems = [
  { id: 'settings', label: 'Settings', icon: Settings },
]

export default function Sidebar({ open, activeNav, onNavChange, onClose }) {
  const [collapsed, setCollapsed] = useState(false)

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={`
          hidden lg:flex flex-col bg-slate-900 border-r border-slate-800
          transition-all duration-300 ease-in-out flex-shrink-0
          ${collapsed ? 'w-[68px]' : 'w-60'}
        `}
      >
        {/* Logo */}
        <div className={`flex items-center h-16 px-4 border-b border-slate-800 flex-shrink-0 ${collapsed ? 'justify-center' : 'gap-3'}`}>
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex-shrink-0">
            <Shield className="w-4 h-4 text-cyan-400" />
          </div>
          {!collapsed && (
            <div>
              <p className="text-sm font-bold text-slate-100 leading-none">CyberShield</p>
              <p className="text-xs text-slate-500 mt-0.5">Security Platform</p>
            </div>
          )}
        </div>

        {/* Navigation */}
        <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
          {navItems.map(({ id, label, icon: Icon }) => {
            const isActive = activeNav === id
            return (
              <button
                key={id}
                onClick={() => onNavChange(id)}
                title={collapsed ? label : undefined}
                className={`w-full text-left ${collapsed ? 'justify-center px-2' : ''} ${isActive ? 'nav-item-active' : 'nav-item'}`}
              >
                <Icon className={`w-4.5 h-4.5 flex-shrink-0 ${isActive ? 'text-cyan-400' : ''}`} style={{ width: '18px', height: '18px' }} />
                {!collapsed && <span>{label}</span>}
                {!collapsed && isActive && (
                  <span className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400" />
                )}
              </button>
            )
          })}
        </nav>

        {/* Bottom section */}
        <div className="px-2 pb-4 space-y-0.5 border-t border-slate-800 pt-3">
          {bottomItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => onNavChange(id)}
              title={collapsed ? label : undefined}
              className={`w-full text-left ${collapsed ? 'justify-center px-2' : ''} ${activeNav === id ? 'nav-item-active' : 'nav-item'}`}
            >
              <Icon style={{ width: '18px', height: '18px' }} className="flex-shrink-0" />
              {!collapsed && <span>{label}</span>}
            </button>
          ))}

          {/* Collapse toggle */}
          <button
            onClick={() => setCollapsed(!collapsed)}
            className={`w-full nav-item mt-1 ${collapsed ? 'justify-center px-2' : ''}`}
            title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {collapsed
              ? <ChevronRight style={{ width: '18px', height: '18px' }} className="flex-shrink-0" />
              : <><ChevronLeft style={{ width: '18px', height: '18px' }} className="flex-shrink-0" /><span>Collapse</span></>
            }
          </button>
        </div>

        {/* User profile */}
        {!collapsed && (
          <div className="px-3 pb-4">
            <div className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/50">
              <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-xs font-bold text-white flex-shrink-0">
                A
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold text-slate-200 truncate">Admin User</p>
                <p className="text-xs text-slate-500 truncate">SOC Analyst L2</p>
              </div>
              <Lock style={{ width: '13px', height: '13px' }} className="text-slate-600 flex-shrink-0 ml-auto" />
            </div>
          </div>
        )}
      </aside>

      {/* Mobile Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-30 flex flex-col bg-slate-900 border-r border-slate-800 w-64
          transition-transform duration-300 ease-in-out
          lg:hidden
          ${open ? 'translate-x-0' : '-translate-x-full'}
        `}
      >
        {/* Logo */}
        <div className="flex items-center gap-3 h-16 px-4 border-b border-slate-800 flex-shrink-0">
          <div className="flex items-center justify-center w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40">
            <Shield className="w-4 h-4 text-cyan-400" />
          </div>
          <div>
            <p className="text-sm font-bold text-slate-100 leading-none">CyberShield</p>
            <p className="text-xs text-slate-500 mt-0.5">Security Platform</p>
          </div>
        </div>

        <nav className="flex-1 px-2 py-4 space-y-0.5 overflow-y-auto">
          {navItems.map(({ id, label, icon: Icon }) => {
            const isActive = activeNav === id
            return (
              <button
                key={id}
                onClick={() => { onNavChange(id); onClose() }}
                className={`w-full text-left ${isActive ? 'nav-item-active' : 'nav-item'}`}
              >
                <Icon style={{ width: '18px', height: '18px' }} className="flex-shrink-0" />
                <span>{label}</span>
                {isActive && <span className="ml-auto w-1.5 h-1.5 rounded-full bg-cyan-400" />}
              </button>
            )
          })}
        </nav>

        <div className="px-2 pb-4 space-y-0.5 border-t border-slate-800 pt-3">
          {bottomItems.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => { onNavChange(id); onClose() }}
              className={`w-full text-left ${activeNav === id ? 'nav-item-active' : 'nav-item'}`}
            >
              <Icon style={{ width: '18px', height: '18px' }} />
              <span>{label}</span>
            </button>
          ))}
        </div>

        <div className="px-3 pb-4">
          <div className="flex items-center gap-3 p-2.5 rounded-lg bg-slate-800/60 border border-slate-700/50">
            <div className="w-7 h-7 rounded-full bg-gradient-to-br from-cyan-400 to-blue-500 flex items-center justify-center text-xs font-bold text-white">
              A
            </div>
            <div className="min-w-0">
              <p className="text-xs font-semibold text-slate-200 truncate">Admin User</p>
              <p className="text-xs text-slate-500 truncate">SOC Analyst L2</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
