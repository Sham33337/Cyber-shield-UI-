import {
  AlertOctagon,
  AlertTriangle,
  Info,
  ShieldCheck,
  Activity,
  TrendingUp,
  TrendingDown,
  Clock,
  CheckCircle2,
} from 'lucide-react'
import VulnerabilityTable from '../components/VulnerabilityTable'
import { stats } from '../data/vulnerabilities'

function StatCard({ label, value, icon: Icon, iconBg, iconColor, trend, trendLabel, sub }) {
  return (
    <div className="stat-card">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">{label}</p>
          <p className="text-3xl font-bold text-slate-100 mt-1.5 tabular-nums">{value}</p>
          {sub && <p className="text-xs text-slate-500 mt-1">{sub}</p>}
        </div>
        <div className={`flex items-center justify-center w-10 h-10 rounded-xl ${iconBg}`}>
          <Icon style={{ width: '18px', height: '18px' }} className={iconColor} />
        </div>
      </div>
      {trend !== undefined && (
        <div className="flex items-center gap-1.5 mt-3 pt-3 border-t border-slate-800">
          {trend > 0
            ? <TrendingUp style={{ width: '13px', height: '13px' }} className="text-red-400" />
            : <TrendingDown style={{ width: '13px', height: '13px' }} className="text-emerald-400" />
          }
          <span className={`text-xs font-medium ${trend > 0 ? 'text-red-400' : 'text-emerald-400'}`}>
            {trend > 0 ? '+' : ''}{trend}%
          </span>
          <span className="text-xs text-slate-600">{trendLabel}</span>
        </div>
      )}
    </div>
  )
}

function RiskMeter({ critical, high, medium, low, total }) {
  const pctC = (critical / total) * 100
  const pctH = (high / total) * 100
  const pctM = (medium / total) * 100
  const pctL = (low / total) * 100
  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Risk Distribution</p>
        <Activity style={{ width: '16px', height: '16px' }} className="text-slate-600" />
      </div>
      <div className="flex h-2.5 rounded-full overflow-hidden gap-px">
        <div className="bg-purple-500 rounded-l-full" style={{ width: `${pctC}%` }} title={`Critical: ${critical}`} />
        <div className="bg-red-500" style={{ width: `${pctH}%` }} title={`High: ${high}`} />
        <div className="bg-amber-500" style={{ width: `${pctM}%` }} title={`Medium: ${medium}`} />
        <div className="bg-emerald-500 rounded-r-full" style={{ width: `${pctL}%` }} title={`Low: ${low}`} />
      </div>
      <div className="grid grid-cols-2 gap-2 mt-4">
        {[
          { label: 'Critical', count: critical, color: 'bg-purple-500', text: 'text-purple-400' },
          { label: 'High', count: high, color: 'bg-red-500', text: 'text-red-400' },
          { label: 'Medium', count: medium, color: 'bg-amber-500', text: 'text-amber-400' },
          { label: 'Low', count: low, color: 'bg-emerald-500', text: 'text-emerald-400' },
        ].map(({ label, count, color, text }) => (
          <div key={label} className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-sm flex-shrink-0 ${color}`} />
            <span className="text-xs text-slate-400">{label}</span>
            <span className={`text-xs font-bold tabular-nums ml-auto ${text}`}>{count}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

function StatusOverview({ open, inProgress, patched }) {
  const total = open + inProgress + patched
  return (
    <div className="stat-card">
      <div className="flex items-center justify-between mb-3">
        <p className="text-xs text-slate-500 font-medium uppercase tracking-wider">Remediation Status</p>
        <ShieldCheck style={{ width: '16px', height: '16px' }} className="text-slate-600" />
      </div>
      <div className="space-y-2.5">
        {[
          { label: 'Open', count: open, color: 'bg-red-500', track: 'bg-red-500/20', icon: AlertOctagon, textColor: 'text-red-400' },
          { label: 'In Progress', count: inProgress, color: 'bg-amber-500', track: 'bg-amber-500/20', icon: Clock, textColor: 'text-amber-400' },
          { label: 'Patched', count: patched, color: 'bg-emerald-500', track: 'bg-emerald-500/20', icon: CheckCircle2, textColor: 'text-emerald-400' },
        ].map(({ label, count, color, track, icon: Icon, textColor }) => (
          <div key={label}>
            <div className="flex items-center justify-between mb-1">
              <div className="flex items-center gap-1.5">
                <Icon style={{ width: '12px', height: '12px' }} className={textColor} />
                <span className="text-xs text-slate-400">{label}</span>
              </div>
              <span className={`text-xs font-bold tabular-nums ${textColor}`}>
                {count} <span className="text-slate-600 font-normal">/ {total}</span>
              </span>
            </div>
            <div className={`h-1.5 rounded-full ${track} overflow-hidden`}>
              <div
                className={`h-full rounded-full ${color} transition-all duration-500`}
                style={{ width: `${(count / total) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default function Dashboard() {
  return (
    <div className="px-4 sm:px-6 py-6 space-y-6 max-w-screen-2xl mx-auto">
      {/* Page title */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-100">Security Overview</h1>
          <p className="text-sm text-slate-500 mt-0.5">
            Last scanned: <span className="text-slate-400">Today at 09:42 AM UTC</span>
          </p>
        </div>
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800">
          <span className="w-2 h-2 rounded-full bg-amber-400 animate-pulse" />
          <span className="text-xs text-amber-400 font-medium">9 unresolved</span>
        </div>
      </div>

      {/* Top Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          label="Total Findings"
          value={stats.total}
          icon={Activity}
          iconBg="bg-slate-800"
          iconColor="text-slate-400"
          trend={12}
          trendLabel="vs last scan"
        />
        <StatCard
          label="Critical / High"
          value={stats.critical + stats.high}
          icon={AlertOctagon}
          iconBg="bg-red-500/15"
          iconColor="text-red-400"
          trend={8}
          trendLabel="vs last scan"
          sub={`${stats.critical} critical · ${stats.high} high`}
        />
        <StatCard
          label="Medium"
          value={stats.medium}
          icon={AlertTriangle}
          iconBg="bg-amber-500/15"
          iconColor="text-amber-400"
          trend={-5}
          trendLabel="vs last scan"
        />
        <StatCard
          label="Patched"
          value={stats.patched}
          icon={ShieldCheck}
          iconBg="bg-emerald-500/15"
          iconColor="text-emerald-400"
          trend={-15}
          trendLabel="vs last scan"
          sub={`${Math.round((stats.patched / stats.total) * 100)}% remediation rate`}
        />
      </div>

      {/* Middle Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <RiskMeter
          critical={stats.critical}
          high={stats.high}
          medium={stats.medium}
          low={stats.low}
          total={stats.total}
        />
        <StatusOverview
          open={stats.open}
          inProgress={stats.inProgress}
          patched={stats.patched}
        />
      </div>

      {/* Vulnerability Table */}
      <VulnerabilityTable />
    </div>
  )
}
