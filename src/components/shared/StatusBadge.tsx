import { Badge } from '@/components/ui/badge'
import { Info } from 'lucide-react'
import type { HealthStatus, IncidentStatus, ProtectionStatus, Severity } from '@/types'

export function SeverityBadge({ severity }: { severity: Severity }) {
  const map: Record<Severity, { label: string; variant: 'critical' | 'warning' | 'info' | 'muted' }> = {
    critical: { label: 'Critical', variant: 'critical' },
    high: { label: 'High', variant: 'warning' },
    medium: { label: 'Medium', variant: 'info' },
    low: { label: 'Low', variant: 'muted' },
  }
  const cfg = map[severity]
  return <Badge variant={cfg.variant}>{cfg.label}</Badge>
}

export function HealthBadge({ status }: { status: HealthStatus }) {
  const map: Record<
    HealthStatus,
    { label: string; variant: 'success' | 'warning' | 'critical' | 'muted' }
  > = {
    healthy: { label: 'Healthy', variant: 'success' },
    degraded: { label: 'Degraded', variant: 'warning' },
    offline: { label: 'Offline', variant: 'critical' },
    not_configured: { label: 'Not configured', variant: 'muted' },
  }
  const cfg = map[status]
  return (
    <Badge variant={cfg.variant}>
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          status === 'healthy'
            ? 'bg-emerald-500'
            : status === 'degraded'
              ? 'bg-amber-500'
              : status === 'offline'
                ? 'bg-red-500'
                : 'bg-slate-400'
        }`}
      />
      {cfg.label}
    </Badge>
  )
}

export function ProtectionBadge({ status }: { status: ProtectionStatus }) {
  const map: Record<
    ProtectionStatus,
    { label: string; variant: 'success' | 'warning' | 'critical' | 'info' }
  > = {
    protected: { label: 'Protected', variant: 'success' },
    at_risk: { label: 'At Risk', variant: 'warning' },
    unprotected: { label: 'Unprotected', variant: 'critical' },
    contained: { label: 'Contained', variant: 'info' },
  }
  const cfg = map[status]
  return <Badge variant={cfg.variant}>{cfg.label}</Badge>
}

export function IncidentStatusBadge({ status }: { status: IncidentStatus }) {
  const map: Record<
    IncidentStatus,
    { label: string; variant: 'critical' | 'warning' | 'info' | 'success' | 'muted' }
  > = {
    active: { label: 'Active', variant: 'critical' },
    investigating: { label: 'Investigating', variant: 'warning' },
    acknowledged: { label: 'Acknowledged', variant: 'info' },
    escalated: { label: 'Escalated', variant: 'critical' },
    resolved: { label: 'Resolved', variant: 'success' },
  }
  const cfg = map[status]
  return <Badge variant={cfg.variant}>{cfg.label}</Badge>
}

export function DemoBanner({
  label = 'Illustrative Demo Data',
  description = 'Frontend preview connected to typed mock services. No live Windows agent, Restic engine, or containment action is executing.',
}: {
  label?: string
  description?: string
}) {
  return (
    <div className="flex items-start sm:items-center gap-2.5 rounded-md border border-blue-200/80 bg-blue-50/70 px-3.5 py-2 text-xs text-blue-900 dark:border-blue-900/60 dark:bg-blue-950/30 dark:text-blue-200">
      <Info className="h-4 w-4 shrink-0 text-blue-600 dark:text-blue-400 mt-0.5 sm:mt-0" />
      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5">
        <span className="font-semibold">{label}:</span>
        <span className="text-blue-800/90 dark:text-blue-300/90">{description}</span>
      </div>
    </div>
  )
}

export function PageHeader({
  title,
  description,
  actions,
}: {
  title: string
  description: string
  actions?: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <h1 className="text-xl font-semibold tracking-tight text-foreground">{title}</h1>
        <p className="text-xs text-muted-foreground mt-0.5">{description}</p>
      </div>
      {actions && <div className="flex flex-wrap items-center gap-2">{actions}</div>}
    </div>
  )
}
