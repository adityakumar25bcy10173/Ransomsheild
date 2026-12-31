import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from 'recharts'
import {
  AlertTriangle,
  Archive,
  ArrowUpRight,
  Gauge,
  Monitor,
  ShieldAlert,
  ShieldCheck,
} from 'lucide-react'
import {
  MOCK_ACTIVITY_24H,
  MOCK_ACTIVITY_30D,
  MOCK_ACTIVITY_7D,
  MOCK_INCIDENTS,
  MOCK_OVERVIEW_METRICS,
  MOCK_RISK_DISTRIBUTION,
  MOCK_SECURITY_EVENTS,
  MOCK_SYSTEM_HEALTH,
} from '@/mocks/data'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import {
  DemoBanner,
  HealthBadge,
  IncidentStatusBadge,
  PageHeader,
  SeverityBadge,
} from '@/components/shared/StatusBadge'
import { formatRelativeTime } from '@/lib/utils'
import { useAppStore } from '@/stores/appStore'

type TimeRange = '24h' | '7d' | '30d'

export function OverviewPage() {
  const [range, setRange] = useState<TimeRange>('24h')
  const { globalSearch } = useAppStore()

  const activityData =
    range === '24h' ? MOCK_ACTIVITY_24H : range === '7d' ? MOCK_ACTIVITY_7D : MOCK_ACTIVITY_30D

  const filteredEvents = MOCK_SECURITY_EVENTS.filter(
    (e) =>
      !globalSearch ||
      e.endpoint.toLowerCase().includes(globalSearch.toLowerCase()) ||
      e.eventType.toLowerCase().includes(globalSearch.toLowerCase()) ||
      e.process.toLowerCase().includes(globalSearch.toLowerCase()),
  )

  const kpis = [
    {
      label: 'Total Endpoints',
      value: MOCK_OVERVIEW_METRICS.totalEndpoints,
      sub: 'Windows workstations & servers',
      icon: Monitor,
      tone: 'text-foreground',
      to: '/endpoints',
    },
    {
      label: 'Protected Endpoints',
      value: MOCK_OVERVIEW_METRICS.protectedEndpoints,
      sub: '87.5% fleet coverage',
      icon: ShieldCheck,
      tone: 'text-emerald-600 dark:text-emerald-400',
      to: '/protection',
    },
    {
      label: 'At-Risk Endpoints',
      value: MOCK_OVERVIEW_METRICS.atRiskEndpoints,
      sub: 'Requires immediate review',
      icon: AlertTriangle,
      tone: 'text-amber-600 dark:text-amber-400',
      to: '/endpoints',
    },
    {
      label: 'Active Incidents',
      value: MOCK_OVERVIEW_METRICS.activeIncidents,
      sub: '1 critical containment pending',
      icon: ShieldAlert,
      tone: 'text-red-600 dark:text-red-400',
      to: '/incidents',
    },
    {
      label: 'Backup Success Rate',
      value: `${MOCK_OVERVIEW_METRICS.backupSuccessRate}%`,
      sub: 'Last 30 days (Restic)',
      icon: Archive,
      tone: 'text-primary',
      to: '/backups',
    },
    {
      label: 'Recovery Readiness',
      value: `${MOCK_OVERVIEW_METRICS.recoveryReadinessScore}/100`,
      sub: 'Illustrative demo score',
      icon: Gauge,
      tone: 'text-emerald-600 dark:text-emerald-400',
      to: '/readiness',
    },
  ]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Security Overview"
        description="Unified ransomware posture, endpoint protection, telemetry, and recovery readiness."
      />

      <DemoBanner />

      {/* Top 6 Metric Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
        {kpis.map((kpi) => {
          const Icon = kpi.icon
          return (
            <Link key={kpi.label} to={kpi.to} className="group block">
              <Card className="h-full transition-colors hover:border-primary/40">
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <span className="text-[11px] font-medium text-muted-foreground">
                      {kpi.label}
                    </span>
                    <Icon className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <div className={`mt-2 text-2xl font-semibold tracking-tight ${kpi.tone}`}>
                    {kpi.value}
                  </div>
                  <div className="mt-1 flex items-center justify-between text-[11px] text-muted-foreground">
                    <span className="truncate">{kpi.sub}</span>
                    <ArrowUpRight className="h-3 w-3 opacity-0 group-hover:opacity-100 transition-opacity shrink-0" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          )
        })}
      </div>

      {/* Charts Row: Security Activity & Risk Distribution */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <div>
              <CardTitle>Security Activity</CardTitle>
              <CardDescription>Normal vs suspicious telemetry events over time</CardDescription>
            </div>
            <div className="flex items-center rounded-md border bg-secondary/40 p-0.5">
              {(['24h', '7d', '30d'] as const).map((t) => (
                <button
                  key={t}
                  onClick={() => setRange(t)}
                  className={`rounded px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    range === t
                      ? 'bg-card text-foreground shadow-2xs'
                      : 'text-muted-foreground hover:text-foreground'
                  }`}
                >
                  {t === '24h' ? '24 hours' : t === '7d' ? '7 days' : '30 days'}
                </button>
              ))}
            </div>
          </CardHeader>
          <CardContent>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={activityData} margin={{ top: 8, right: 8, left: -16, bottom: 0 }}>
                  <defs>
                    <linearGradient id="normalGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#2563eb" stopOpacity={0.22} />
                      <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                    </linearGradient>
                    <linearGradient id="suspGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#dc2626" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="#dc2626" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis
                    dataKey="label"
                    tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      borderColor: 'var(--border)',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Area
                    type="monotone"
                    dataKey="normalEvents"
                    name="Normal Events"
                    stroke="#2563eb"
                    strokeWidth={2}
                    fill="url(#normalGrad)"
                  />
                  <Area
                    type="monotone"
                    dataKey="suspiciousEvents"
                    name="Suspicious Events"
                    stroke="#dc2626"
                    strokeWidth={2}
                    fill="url(#suspGrad)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Risk Distribution</CardTitle>
            <CardDescription>Endpoints grouped by current risk tier</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="h-44 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={MOCK_RISK_DISTRIBUTION}
                  margin={{ top: 8, right: 8, left: -24, bottom: 0 }}
                >
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis
                    dataKey="level"
                    tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      borderColor: 'var(--border)',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Bar dataKey="count" name="Endpoints" radius={[4, 4, 0, 0]}>
                    {MOCK_RISK_DISTRIBUTION.map((entry) => (
                      <Cell key={entry.level} fill={entry.color} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
            <div className="grid grid-cols-2 gap-2 text-xs">
              {MOCK_RISK_DISTRIBUTION.map((r) => (
                <div
                  key={r.level}
                  className="flex items-center justify-between rounded-md border px-2.5 py-1.5"
                >
                  <span className="capitalize text-muted-foreground">{r.level}</span>
                  <span className="font-semibold">{r.count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Bottom Grid: Recent Events + Protection Status + Recent Incidents */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
            <div>
              <CardTitle>Recent Security Events</CardTitle>
              <CardDescription>Latest Windows behavioural and backup telemetry</CardDescription>
            </div>
            <Link to="/monitoring" className="text-xs font-medium text-primary hover:underline">
              View live stream
            </Link>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Time</TableHead>
                  <TableHead>Event Type</TableHead>
                  <TableHead>Endpoint</TableHead>
                  <TableHead>Process</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {filteredEvents.map((ev) => (
                  <TableRow key={ev.id}>
                    <TableCell className="text-muted-foreground whitespace-nowrap">
                      {formatRelativeTime(ev.timestamp)}
                    </TableCell>
                    <TableCell className="font-medium">{ev.eventType}</TableCell>
                    <TableCell className="font-mono text-[11px]">{ev.endpoint}</TableCell>
                    <TableCell className="font-mono text-[11px] text-muted-foreground">
                      {ev.process}
                    </TableCell>
                    <TableCell>
                      <SeverityBadge severity={ev.severity} />
                    </TableCell>
                    <TableCell className="capitalize text-muted-foreground">{ev.status}</TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader className="pb-3">
              <CardTitle>Protection Status</CardTitle>
              <CardDescription>Core RansomShield engine subsystems</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {MOCK_SYSTEM_HEALTH.map((comp) => (
                <div
                  key={comp.id}
                  className="flex items-start justify-between gap-2 rounded-md border p-2.5"
                >
                  <div className="min-w-0">
                    <div className="text-xs font-medium">{comp.name}</div>
                    <div className="text-[11px] text-muted-foreground truncate">{comp.detail}</div>
                  </div>
                  <HealthBadge status={comp.status} />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-3">
              <div>
                <CardTitle>Recent Incidents</CardTitle>
                <CardDescription>Active & recent investigations</CardDescription>
              </div>
              <Link to="/incidents" className="text-xs font-medium text-primary hover:underline">
                All incidents
              </Link>
            </CardHeader>
            <CardContent className="space-y-2.5">
              {MOCK_INCIDENTS.map((inc) => (
                <Link
                  key={inc.id}
                  to={`/incidents?id=${inc.id}`}
                  className="block rounded-md border p-2.5 hover:border-primary/40 transition-colors"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] text-muted-foreground">{inc.id}</span>
                    <div className="flex items-center gap-1.5">
                      <SeverityBadge severity={inc.severity} />
                      <IncidentStatusBadge status={inc.status} />
                    </div>
                  </div>
                  <div className="mt-1 text-xs font-medium text-foreground line-clamp-1">
                    {inc.title}
                  </div>
                  <div className="mt-0.5 text-[11px] text-muted-foreground">
                    {inc.endpoint} · Risk {inc.riskScore}/100
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
