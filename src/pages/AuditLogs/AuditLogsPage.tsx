import { useMemo, useState } from 'react'
import { Download, Search } from 'lucide-react'
import { toast } from 'sonner'
import { MOCK_AUDIT_LOGS } from '@/mocks/data'
import { Card, CardContent } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { DemoBanner, PageHeader } from '@/components/shared/StatusBadge'
import { formatRelativeTime } from '@/lib/utils'

export function AuditLogsPage() {
  const [search, setSearch] = useState('')
  const [actionFilter, setActionFilter] = useState('all')
  const [dateRange, setDateRange] = useState('7d')

  const filtered = useMemo(() => {
    return MOCK_AUDIT_LOGS.filter((log) => {
      const q = search.toLowerCase()
      const matchesSearch =
        !q ||
        log.user.toLowerCase().includes(q) ||
        log.resource.toLowerCase().includes(q) ||
        log.endpoint.toLowerCase().includes(q) ||
        log.action.toLowerCase().includes(q)
      const matchesAction = actionFilter === 'all' || log.action === actionFilter
      return matchesSearch && matchesAction
    })
  }, [search, actionFilter])

  const handleExportCsv = () => {
    const header = 'ID,Timestamp,User,Role,Action,Resource,Endpoint,Result,Source\n'
    const rows = filtered
      .map(
        (l) =>
          `${l.id},${l.timestamp},${l.user},${l.role},"${l.action}","${l.resource}",${l.endpoint},${l.result},${l.source}`,
      )
      .join('\n')
    const blob = new Blob([header + rows], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = 'ransomshield-audit-logs-demo.csv'
    a.click()
    URL.revokeObjectURL(url)
    toast.success('Exported demo audit logs CSV.')
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Audit Logs"
        description="Immutable operator, backup, containment, and authentication audit trail."
        actions={
          <Button size="sm" variant="outline" onClick={handleExportCsv}>
            <Download className="h-3.5 w-3.5" />
            Export CSV (Demo)
          </Button>
        }
      />

      <DemoBanner />

      <Card>
        <CardContent className="p-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 max-w-sm">
            <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
            <Input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search user, resource, endpoint..."
              className="pl-8"
            />
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <Select value={actionFilter} onValueChange={setActionFilter}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Filter by action" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Actions</SelectItem>
                <SelectItem value="Backup created">Backup created</SelectItem>
                <SelectItem value="Snapshot restored">Snapshot restored</SelectItem>
                <SelectItem value="Incident acknowledged">Incident acknowledged</SelectItem>
                <SelectItem value="Policy updated">Policy updated</SelectItem>
                <SelectItem value="Recovery approved">Recovery approved</SelectItem>
                <SelectItem value="User login">User login</SelectItem>
                <SelectItem value="Containment requested">Containment requested</SelectItem>
              </SelectContent>
            </Select>

            <Select value={dateRange} onValueChange={setDateRange}>
              <SelectTrigger className="w-[130px]">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24h">Last 24 hours</SelectItem>
                <SelectItem value="7d">Last 7 days</SelectItem>
                <SelectItem value="30d">Last 30 days</SelectItem>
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
                <TableHead>Timestamp</TableHead>
                <TableHead>User</TableHead>
                <TableHead>Role</TableHead>
                <TableHead>Action</TableHead>
                <TableHead>Resource</TableHead>
                <TableHead>Endpoint</TableHead>
                <TableHead>Result</TableHead>
                <TableHead>Source</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filtered.map((log) => (
                <TableRow key={log.id}>
                  <TableCell className="text-muted-foreground whitespace-nowrap">
                    {formatRelativeTime(log.timestamp)}
                  </TableCell>
                  <TableCell className="font-mono text-[11px]">{log.user}</TableCell>
                  <TableCell className="text-muted-foreground">{log.role}</TableCell>
                  <TableCell className="font-medium">{log.action}</TableCell>
                  <TableCell className="font-mono text-[11px]">{log.resource}</TableCell>
                  <TableCell className="font-mono text-[11px]">{log.endpoint}</TableCell>
                  <TableCell>
                    <Badge variant={log.result === 'success' ? 'success' : 'warning'}>
                      {log.result}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">{log.source}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
