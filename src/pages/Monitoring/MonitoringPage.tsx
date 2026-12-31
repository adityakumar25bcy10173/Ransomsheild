import { useState } from 'react'
import { Activity, Filter } from 'lucide-react'
import { MOCK_MONITORING_COLLECTORS, MOCK_TELEMETRY_EVENTS } from '@/mocks/data'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { DemoBanner, HealthBadge, PageHeader } from '@/components/shared/StatusBadge'
import { formatRelativeTime } from '@/lib/utils'
import type { TelemetryEvent } from '@/types'

export function MonitoringPage() {
  const [category, setCategory] = useState<'all' | TelemetryEvent['category']>('all')

  const filtered =
    category === 'all'
      ? MOCK_TELEMETRY_EVENTS
      : MOCK_TELEMETRY_EVENTS.filter((e) => e.category === category)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Windows Monitoring Engine"
        description="Real-time telemetry collectors (Sysmon, ETW, NTFS minifilter, process tree, Windows Event Logs)."
      />

      <DemoBanner
        label="Demo Telemetry Mode"
        description="Displaying illustrative Windows telemetry until connected to local Sysmon, ETW, and minifilter services."
      />

      {/* Collector Cards */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
        {MOCK_MONITORING_COLLECTORS.map((col) => (
          <Card key={col.id}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <Activity className="h-4 w-4 text-primary" />
                  <CardTitle>{col.name}</CardTitle>
                </div>
                <HealthBadge status={col.status} />
              </div>
              <CardDescription className="line-clamp-2 pt-1">{col.description}</CardDescription>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-2 pt-2 text-xs">
              <div className="rounded-md bg-secondary/50 p-2">
                <div className="text-[10px] text-muted-foreground">Ingestion Rate</div>
                <div className="font-semibold">{col.ingestionRateEps} evt/s</div>
              </div>
              <div className="rounded-md bg-secondary/50 p-2">
                <div className="text-[10px] text-muted-foreground">Queue Lag</div>
                <div className="font-semibold">{col.queueLagMs} ms</div>
              </div>
              <div className="rounded-md bg-secondary/50 p-2">
                <div className="text-[10px] text-muted-foreground">Events Collected</div>
                <div className="font-semibold">{col.eventsCollected.toLocaleString()}</div>
              </div>
              <div className="rounded-md bg-secondary/50 p-2">
                <div className="text-[10px] text-muted-foreground">Dropped Events</div>
                <div
                  className={`font-semibold ${
                    col.droppedEvents > 0 ? 'text-amber-600 dark:text-amber-400' : ''
                  }`}
                >
                  {col.droppedEvents}
                </div>
              </div>
              <div className="col-span-2 text-[11px] text-muted-foreground pt-1">
                Last event received: {formatRelativeTime(col.lastEventReceived)}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Event Stream Table */}
      <Card>
        <CardHeader className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <CardTitle>Telemetry Event Stream (Demo)</CardTitle>
            <CardDescription>Normalized Windows process, file, network, and system events</CardDescription>
          </div>
          <div className="flex items-center gap-1.5">
            <Filter className="h-3.5 w-3.5 text-muted-foreground mr-1" />
            {(['all', 'process', 'file', 'network', 'system'] as const).map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize transition-colors cursor-pointer ${
                  category === cat
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-secondary text-muted-foreground hover:text-foreground'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Time</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Endpoint</TableHead>
                <TableHead>Process</TableHead>
                <TableHead>PID / PPID</TableHead>
                <TableHead>File / Target Path</TableHead>
                <TableHead>Event Details</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((ev) => (
                <TableRow key={ev.id}>
                  <TableCell className="text-muted-foreground whitespace-nowrap">
                    {formatRelativeTime(ev.timestamp)}
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline" className="capitalize">
                      {ev.category}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-mono text-[11px]">{ev.endpoint}</TableCell>
                  <TableCell className="font-mono text-[11px] font-medium">{ev.process}</TableCell>
                  <TableCell className="font-mono text-[11px] text-muted-foreground">
                    {ev.pid} / {ev.parentPid}
                  </TableCell>
                  <TableCell className="font-mono text-[11px] max-w-[240px] truncate">
                    {ev.filePath}
                  </TableCell>
                  <TableCell className="text-muted-foreground max-w-[300px]">{ev.details}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
