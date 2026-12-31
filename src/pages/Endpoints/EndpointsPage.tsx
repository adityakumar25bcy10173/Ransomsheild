import { useMemo, useState } from 'react'
import { ArrowUpDown, Cpu, HardDrive, Search } from 'lucide-react'
import {
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { MOCK_ENDPOINTS } from '@/mocks/data'
import { Card, CardContent } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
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
  PageHeader,
  ProtectionBadge,
  SeverityBadge,
} from '@/components/shared/StatusBadge'
import { formatRelativeTime } from '@/lib/utils'
import type { Endpoint } from '@/types'

export function EndpointsPage() {
  const [search, setSearch] = useState('')
  const [statusFilter, setStatusFilter] = useState<string>('all')
  const [riskFilter, setRiskFilter] = useState<string>('all')
  const [sortAsc, setSortAsc] = useState(true)
  const [page, setPage] = useState(1)
  const [selected, setSelected] = useState<Endpoint | null>(null)
  const pageSize = 5

  const filtered = useMemo(() => {
    return MOCK_ENDPOINTS.filter((ep) => {
      const q = search.toLowerCase()
      const matchesSearch =
        !q ||
        ep.name.toLowerCase().includes(q) ||
        ep.hostname.toLowerCase().includes(q) ||
        ep.ipAddress.includes(q) ||
        ep.assignedUser.toLowerCase().includes(q)
      const matchesStatus = statusFilter === 'all' || ep.protectionStatus === statusFilter
      const matchesRisk = riskFilter === 'all' || ep.riskLevel === riskFilter
      return matchesSearch && matchesStatus && matchesRisk
    }).sort((a, b) =>
      sortAsc ? a.hostname.localeCompare(b.hostname) : b.hostname.localeCompare(a.hostname),
    )
  }, [search, statusFilter, riskFilter, sortAsc])

  const totalPages = Math.max(1, Math.ceil(filtered.length / pageSize))
  const paginated = filtered.slice((page - 1) * pageSize, page * pageSize)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Windows Endpoints"
        description="Inventory, agent health, monitoring status, and risk posture across managed hosts."
      />

      <DemoBanner />

      <Card>
        <CardContent className="p-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => {
                setSearch(e.target.value)
                setPage(1)
              }}
              placeholder="Search hostname, IP, or assigned user..."
              className="pl-8"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Select
              value={statusFilter}
              onValueChange={(v) => {
                setStatusFilter(v)
                setPage(1)
              }}
            >
              <SelectTrigger className="w-[155px]">
                <SelectValue placeholder="Protection status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Statuses</SelectItem>
                <SelectItem value="protected">Protected</SelectItem>
                <SelectItem value="at_risk">At Risk</SelectItem>
                <SelectItem value="unprotected">Unprotected</SelectItem>
              </SelectContent>
            </Select>

            <Select
              value={riskFilter}
              onValueChange={(v) => {
                setRiskFilter(v)
                setPage(1)
              }}
            >
              <SelectTrigger className="w-[140px]">
                <SelectValue placeholder="Risk level" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Risk Tiers</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="high">High</SelectItem>
                <SelectItem value="medium">Medium</SelectItem>
                <SelectItem value="low">Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>
                  <button
                    onClick={() => setSortAsc((s) => !s)}
                    className="inline-flex items-center gap-1 hover:text-foreground cursor-pointer"
                  >
                    Hostname
                    <ArrowUpDown className="h-3 w-3" />
                  </button>
                </TableHead>
                <TableHead>Endpoint Name</TableHead>
                <TableHead>Operating System</TableHead>
                <TableHead>IP Address</TableHead>
                <TableHead>Assigned User</TableHead>
                <TableHead>Protection</TableHead>
                <TableHead>Risk</TableHead>
                <TableHead>Last Seen</TableHead>
                <TableHead>Last Backup</TableHead>
                <TableHead>Agent Health</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {paginated.length === 0 ? (
                <TableRow>
                  <TableCell colSpan={10} className="h-24 text-center text-muted-foreground">
                    No endpoints match the selected filters.
                  </TableCell>
                </TableRow>
              ) : (
                paginated.map((ep) => (
                  <TableRow
                    key={ep.id}
                    className="cursor-pointer"
                    onClick={() => setSelected(ep)}
                  >
                    <TableCell className="font-mono text-[11px] font-semibold text-primary">
                      {ep.hostname}
                    </TableCell>
                    <TableCell className="font-medium">{ep.name}</TableCell>
                    <TableCell className="text-muted-foreground">{ep.os}</TableCell>
                    <TableCell className="font-mono text-[11px]">{ep.ipAddress}</TableCell>
                    <TableCell className="text-muted-foreground">{ep.assignedUser}</TableCell>
                    <TableCell>
                      <ProtectionBadge status={ep.protectionStatus} />
                    </TableCell>
                    <TableCell>
                      <SeverityBadge severity={ep.riskLevel} />
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatRelativeTime(ep.lastSeen)}
                    </TableCell>
                    <TableCell className="text-muted-foreground">
                      {formatRelativeTime(ep.lastBackup)}
                    </TableCell>
                    <TableCell>
                      <HealthBadge status={ep.agentHealth} />
                    </TableCell>
                  </TableRow>
                ))
              )}
            </TableBody>
          </Table>
        </CardContent>

        <div className="flex items-center justify-between border-t px-4 py-3 text-xs text-muted-foreground">
          <span>
            Showing {paginated.length} of {filtered.length} endpoints
          </span>
          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              disabled={page <= 1}
              onClick={() => setPage((p) => p - 1)}
            >
              Previous
            </Button>
            <span>
              Page {page} of {totalPages}
            </span>
            <Button
              variant="outline"
              size="sm"
              disabled={page >= totalPages}
              onClick={() => setPage((p) => p + 1)}
            >
              Next
            </Button>
          </div>
        </div>
      </Card>

      {/* Endpoint Detail Modal */}
      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-3xl">
          {selected && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-2">
                  <DialogTitle>{selected.hostname}</DialogTitle>
                  <ProtectionBadge status={selected.protectionStatus} />
                  <SeverityBadge severity={selected.riskLevel} />
                </div>
                <DialogDescription>
                  {selected.name} · {selected.os} · {selected.ipAddress}
                </DialogDescription>
              </DialogHeader>

              <div className="grid grid-cols-1 gap-4 md:grid-cols-2 pt-2">
                <div className="rounded-md border p-3 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <Cpu className="h-3.5 w-3.5 text-primary" />
                    Hardware & Agent
                  </div>
                  <div className="text-xs space-y-1 text-muted-foreground">
                    <div>CPU: {selected.hardware.cpu}</div>
                    <div>RAM: {selected.hardware.ram}</div>
                    <div>Disk: {selected.hardware.disk}</div>
                    <div>Agent: {selected.hardware.agentVersion}</div>
                  </div>
                </div>

                <div className="rounded-md border p-3 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-semibold">
                    <HardDrive className="h-3.5 w-3.5 text-primary" />
                    Monitoring & Backup
                  </div>
                  <div className="flex flex-wrap gap-2 text-xs">
                    <span>Sysmon:</span>
                    <HealthBadge status={selected.monitoringHealth.sysmon} />
                    <span>ETW:</span>
                    <HealthBadge status={selected.monitoringHealth.etw} />
                  </div>
                  <div className="text-xs text-muted-foreground space-y-1 pt-1">
                    <div>Repository: {selected.backupSummary.repository}</div>
                    <div>Protected folders: {selected.backupSummary.protectedFoldersCount}</div>
                    <div className="font-mono text-[11px]">
                      Last snapshot: {selected.backupSummary.lastSnapshotId}
                    </div>
                  </div>
                </div>
              </div>

              <div className="rounded-md border p-3 space-y-2">
                <div className="text-xs font-semibold">
                  Running Processes Summary ({selected.runningProcessesSummary.total} total,{' '}
                  {selected.runningProcessesSummary.suspicious} suspicious)
                </div>
                <div className="divide-y text-xs">
                  {selected.runningProcessesSummary.topProcesses.map((proc) => (
                    <div key={proc.pid} className="flex items-center justify-between py-1.5">
                      <span className="font-mono">
                        {proc.name} (PID {proc.pid})
                      </span>
                      <span className="text-muted-foreground">
                        CPU {proc.cpuPercent}% · {proc.memoryMb} MB
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-md border p-3 space-y-2">
                <div className="text-xs font-semibold">Risk Score History</div>
                <div className="h-32 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={selected.riskHistory}>
                      <XAxis
                        dataKey="date"
                        tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
                      />
                      <YAxis
                        domain={[0, 100]}
                        tick={{ fontSize: 10, fill: 'var(--muted-foreground)' }}
                      />
                      <RechartsTooltip />
                      <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#2563eb"
                        strokeWidth={2}
                        dot={{ r: 3 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
