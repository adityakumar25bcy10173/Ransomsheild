import { useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { CheckCircle2, ShieldAlert, ShieldBan } from 'lucide-react'
import { toast } from 'sonner'
import { MOCK_INCIDENTS } from '@/mocks/data'
import { useAppStore } from '@/stores/appStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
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
  IncidentStatusBadge,
  PageHeader,
  SeverityBadge,
} from '@/components/shared/StatusBadge'
import { formatRelativeTime } from '@/lib/utils'
import type { Incident, IncidentStatus } from '@/types'

export function IncidentsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const { requestContainment } = useAppStore()
  const [incidents, setIncidents] = useState<Incident[]>(MOCK_INCIDENTS)
  const [selectedId, setSelectedId] = useState<string>(MOCK_INCIDENTS[0].id)

  const effectiveId = searchParams.get('id') ?? selectedId
  const selected = incidents.find((i) => i.id === effectiveId) ?? incidents[0]

  const updateIncidentStatus = (status: IncidentStatus) => {
    setIncidents((prev) =>
      prev.map((inc) =>
        inc.id === selected.id
          ? {
              ...inc,
              status,
              timeline: [
                ...inc.timeline,
                {
                  time: new Date().toISOString().slice(11, 19) + 'Z',
                  action: `Incident marked as ${status} (Demo)`,
                  actor: 'a.sharma@corp.local',
                },
              ],
            }
          : inc,
      ),
    )
    toast.success(`Incident ${selected.id} updated to "${status}" (Demo)`)
  }

  const handleRequestContainment = () => {
    requestContainment({
      incidentId: selected.id,
      endpoint: selected.endpoint,
      process: `${selected.process} (PID ${selected.pid})`,
      level: 'request_approval',
      actionRequested: `Suspend ${selected.process} & isolate ${selected.endpoint}`,
      requestedBy: 'a.sharma@corp.local',
      reason: selected.riskExplanation,
    })
    toast.success(`Containment approval request staged in Containment Center (Demo)`)
  }

  const activeCount = incidents.filter((i) => i.status === 'active').length
  const investigatingCount = incidents.filter((i) => i.status === 'investigating').length
  const resolvedCount = incidents.filter((i) => i.status === 'resolved').length

  return (
    <div className="space-y-6">
      <PageHeader
        title="Security Incidents"
        description="Explainable ransomware incident triage, timeline reconstruction, and safe containment workflow."
      />

      <DemoBanner />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">Active Incidents</div>
              <div className="mt-1 text-2xl font-semibold text-red-600 dark:text-red-400">
                {activeCount}
              </div>
            </div>
            <ShieldAlert className="h-5 w-5 text-red-500" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">Investigating</div>
              <div className="mt-1 text-2xl font-semibold text-amber-600 dark:text-amber-400">
                {investigatingCount}
              </div>
            </div>
            <ShieldBan className="h-5 w-5 text-amber-500" />
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 flex items-center justify-between">
            <div>
              <div className="text-xs text-muted-foreground">Resolved</div>
              <div className="mt-1 text-2xl font-semibold text-emerald-600 dark:text-emerald-400">
                {resolvedCount}
              </div>
            </div>
            <CheckCircle2 className="h-5 w-5 text-emerald-500" />
          </CardContent>
        </Card>
      </div>

      {/* Incidents Table */}
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Incident ID</TableHead>
                <TableHead>Title</TableHead>
                <TableHead>Endpoint</TableHead>
                <TableHead>Detection Time</TableHead>
                <TableHead>Severity</TableHead>
                <TableHead>Risk Score</TableHead>
                <TableHead>Process</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {incidents.map((inc) => (
                <TableRow
                  key={inc.id}
                  onClick={() => {
                    setSelectedId(inc.id)
                    setSearchParams({ id: inc.id })
                  }}
                  className={`cursor-pointer ${selected.id === inc.id ? 'bg-accent/50' : ''}`}
                >
                  <TableCell className="font-mono text-[11px] font-semibold">{inc.id}</TableCell>
                  <TableCell className="font-medium">{inc.title}</TableCell>
                  <TableCell className="font-mono text-[11px]">{inc.endpoint}</TableCell>
                  <TableCell className="text-muted-foreground whitespace-nowrap">
                    {formatRelativeTime(inc.detectionTime)}
                  </TableCell>
                  <TableCell>
                    <SeverityBadge severity={inc.severity} />
                  </TableCell>
                  <TableCell className="font-semibold">{inc.riskScore}/100</TableCell>
                  <TableCell className="font-mono text-[11px]">{inc.process}</TableCell>
                  <TableCell>
                    <IncidentStatusBadge status={inc.status} />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Investigation Screen */}
      {selected && (
        <Card>
          <CardHeader className="border-b">
            <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
              <div className="space-y-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="font-mono text-xs text-muted-foreground">{selected.id}</span>
                  <SeverityBadge severity={selected.severity} />
                  <IncidentStatusBadge status={selected.status} />
                  <Badge variant="outline">Risk Score: {selected.riskScore}/100</Badge>
                </div>
                <CardTitle className="text-base">{selected.title}</CardTitle>
                <CardDescription>
                  Endpoint: {selected.endpoint} · Process: {selected.process} (PID {selected.pid},
                  Parent PID {selected.parentPid})
                </CardDescription>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => updateIncidentStatus('investigating')}
                >
                  Mark Investigating
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => updateIncidentStatus('acknowledged')}
                >
                  Acknowledge
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => updateIncidentStatus('escalated')}
                >
                  Escalate
                </Button>
                <Button
                  size="sm"
                  variant="outline"
                  onClick={() => updateIncidentStatus('resolved')}
                >
                  Resolve
                </Button>
                <Button size="sm" variant="destructive" onClick={handleRequestContainment}>
                  Request Containment Approval
                </Button>
              </div>
            </div>
          </CardHeader>

          <CardContent className="grid grid-cols-1 gap-6 p-5 lg:grid-cols-2">
            <div className="space-y-4 text-xs">
              <div>
                <h4 className="font-semibold mb-1">Incident Summary & Risk Explanation</h4>
                <p className="text-muted-foreground leading-relaxed">{selected.summary}</p>
                <p className="mt-2 rounded-md border bg-secondary/40 p-2.5 text-muted-foreground">
                  {selected.riskExplanation}
                </p>
              </div>

              <div>
                <h4 className="font-semibold mb-1.5">Affected File Paths</h4>
                <div className="space-y-1">
                  {selected.affectedFilePaths.map((p) => (
                    <div
                      key={p}
                      className="font-mono text-[11px] rounded bg-secondary/60 px-2.5 py-1 break-all"
                    >
                      {p}
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-1.5">MITRE ATT&CK Techniques</h4>
                <div className="flex flex-wrap gap-1.5">
                  {selected.mitreTechniques.map((t) => (
                    <Badge key={t.id} variant="info">
                      {t.id} · {t.name} ({t.tactic})
                    </Badge>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-1.5">Recommended Actions</h4>
                <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                  {selected.recommendedActions.map((act) => (
                    <li key={act}>{act}</li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-4 text-xs">
              <div>
                <h4 className="font-semibold mb-2">Event Timeline</h4>
                <div className="space-y-2 border-l-2 border-border pl-3">
                  {selected.timeline.map((step, idx) => (
                    <div key={idx} className="space-y-0.5">
                      <div className="flex items-center gap-2 text-[11px] text-muted-foreground">
                        <span className="font-mono">{step.time}</span>
                        <span>·</span>
                        <span className="font-medium text-foreground">{step.actor}</span>
                      </div>
                      <div className="text-foreground">{step.action}</div>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h4 className="font-semibold mb-1.5">Evidence Collected</h4>
                <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                  {selected.evidenceCollected.map((ev) => (
                    <li key={ev}>{ev}</li>
                  ))}
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
