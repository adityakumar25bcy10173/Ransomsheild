import { useState } from 'react'
import { Archive, CheckCircle2, Play, RefreshCw, Shield } from 'lucide-react'
import { toast } from 'sonner'
import { backupService } from '@/services/backup/backupService'
import { MOCK_BACKUP_JOBS, MOCK_REPOSITORIES, MOCK_SNAPSHOTS } from '@/mocks/data'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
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
import { DemoBanner, HealthBadge, PageHeader } from '@/components/shared/StatusBadge'
import { formatBytes, formatRelativeTime } from '@/lib/utils'
import type { BackupJob, BackupSnapshot } from '@/types'

export function BackupsPage() {
  const [snapshots, setSnapshots] = useState<BackupSnapshot[]>(MOCK_SNAPSHOTS)
  const [jobs, setJobs] = useState<BackupJob[]>(MOCK_BACKUP_JOBS)
  const [createOpen, setCreateOpen] = useState(false)
  const [selectedSnap, setSelectedSnap] = useState<BackupSnapshot | null>(null)
  const [host, setHost] = useState('WS-FIN-011')
  const [source, setSource] = useState('C:\\Users\\Finance\\Documents\\Ledgers')

  const totalUsed = MOCK_REPOSITORIES.reduce((acc, r) => acc + r.usedBytes, 0)
  const failedJobs = jobs.filter((j) => j.status === 'failed').length

  const handleRunBackup = async () => {
    const job = await backupService.runBackup(host, source, 'Primary-Local-NAS')
    const updatedSnaps = await backupService.getSnapshots()
    const updatedJobs = await backupService.getJobs()
    setSnapshots([...updatedSnaps])
    setJobs([...updatedJobs])
    toast.success(`Demo backup ${job.id} completed and snapshot verified.`)
    setCreateOpen(false)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Restic Backup Center"
        description="Encrypted, deduplicated local & immutable backups, snapshot verification, and repository health."
        actions={
          <Button size="sm" onClick={() => setCreateOpen(true)}>
            <Play className="h-3.5 w-3.5" />
            Create Backup
          </Button>
        }
      />

      <DemoBanner />

      {/* Backup Overview KPIs */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-6">
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Total Snapshots</div>
            <div className="mt-1 text-xl font-semibold">{snapshots.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Last Successful</div>
            <div className="mt-1 text-xl font-semibold">42m ago</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Repository Health</div>
            <div className="mt-1.5">
              <HealthBadge status="healthy" />
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Storage Used</div>
            <div className="mt-1 text-xl font-semibold">{formatBytes(totalUsed)}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Success Rate</div>
            <div className="mt-1 text-xl font-semibold text-emerald-600 dark:text-emerald-400">
              98.5%
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Failed Jobs</div>
            <div className="mt-1 text-xl font-semibold text-red-600 dark:text-red-400">
              {failedJobs}
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="snapshots">
        <TabsList>
          <TabsTrigger value="snapshots">Snapshots ({snapshots.length})</TabsTrigger>
          <TabsTrigger value="repositories">Repositories ({MOCK_REPOSITORIES.length})</TabsTrigger>
          <TabsTrigger value="jobs">Backup Jobs ({jobs.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="snapshots">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Snapshot ID</TableHead>
                    <TableHead>Timestamp</TableHead>
                    <TableHead>Host</TableHead>
                    <TableHead>Source Directory</TableHead>
                    <TableHead>Files</TableHead>
                    <TableHead>Size</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {snapshots.map((s) => (
                    <TableRow
                      key={s.id}
                      className="cursor-pointer"
                      onClick={() => setSelectedSnap(s)}
                    >
                      <TableCell className="font-mono text-[11px] font-semibold text-primary">
                        {s.id}
                      </TableCell>
                      <TableCell className="text-muted-foreground whitespace-nowrap">
                        {formatRelativeTime(s.timestamp)}
                      </TableCell>
                      <TableCell className="font-mono text-[11px]">{s.host}</TableCell>
                      <TableCell className="font-mono text-[11px] max-w-[260px] truncate">
                        {s.sourceDirectory}
                      </TableCell>
                      <TableCell>{s.fileCount.toLocaleString()}</TableCell>
                      <TableCell>{formatBytes(s.sizeBytes)}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            s.status === 'verified' || s.status === 'completed'
                              ? 'success'
                              : s.status === 'warning'
                                ? 'warning'
                                : 'critical'
                          }
                          className="capitalize"
                        >
                          {s.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="repositories">
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
            {MOCK_REPOSITORIES.map((repo) => {
              const pct = Math.round((repo.usedBytes / repo.totalBytes) * 100)
              return (
                <Card key={repo.id}>
                  <CardHeader>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Archive className="h-4 w-4 text-primary" />
                        <CardTitle>{repo.name}</CardTitle>
                      </div>
                      <HealthBadge status={repo.health} />
                    </div>
                    <CardDescription className="font-mono text-[11px]">
                      {repo.location}
                    </CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-3 text-xs">
                    <div className="space-y-1">
                      <div className="flex justify-between text-muted-foreground">
                        <span>
                          {formatBytes(repo.usedBytes)} / {formatBytes(repo.totalBytes)}
                        </span>
                        <span>{pct}%</span>
                      </div>
                      <div className="h-2 w-full rounded-full bg-secondary overflow-hidden">
                        <div className="h-full bg-primary rounded-full" style={{ width: `${pct}%` }} />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 gap-1 text-muted-foreground">
                      <div className="flex items-center gap-1.5">
                        <Shield className="h-3.5 w-3.5 text-emerald-500" />
                        <span>Encryption: {repo.encryptionStatus}</span>
                      </div>
                      <div>Retention: {repo.retentionPolicy}</div>
                      <div>Last integrity check: {formatRelativeTime(repo.lastIntegrityCheck)}</div>
                    </div>
                    <div className="pt-1 flex gap-2">
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={async () => {
                          const res = await backupService.checkRepository(repo.id)
                          toast.success(res.message)
                        }}
                      >
                        <RefreshCw className="h-3.5 w-3.5" />
                        Check Repository
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </TabsContent>

        <TabsContent value="jobs">
          <Card>
            <CardContent className="p-0">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Job ID</TableHead>
                    <TableHead>Job Name</TableHead>
                    <TableHead>Host</TableHead>
                    <TableHead>Source</TableHead>
                    <TableHead>Progress</TableHead>
                    <TableHead>Duration</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {jobs.map((job) => (
                    <TableRow key={job.id}>
                      <TableCell className="font-mono text-[11px]">{job.id}</TableCell>
                      <TableCell className="font-medium">{job.name}</TableCell>
                      <TableCell className="font-mono text-[11px]">{job.host}</TableCell>
                      <TableCell className="font-mono text-[11px] max-w-[220px] truncate">
                        {job.source}
                      </TableCell>
                      <TableCell>{job.progressPercent}%</TableCell>
                      <TableCell className="text-muted-foreground">{job.duration}</TableCell>
                      <TableCell>
                        <Badge
                          variant={
                            job.status === 'completed'
                              ? 'success'
                              : job.status === 'running'
                                ? 'info'
                                : job.status === 'scheduled'
                                  ? 'muted'
                                  : 'critical'
                          }
                          className="capitalize"
                        >
                          {job.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Create Backup Dialog */}
      <Dialog open={createOpen} onOpenChange={setCreateOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create On-Demand Backup (Demo)</DialogTitle>
            <DialogDescription>
              Simulates triggering a Restic snapshot to Primary-Local-NAS.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div className="space-y-1.5">
              <Label>Endpoint Hostname</Label>
              <Input value={host} onChange={(e) => setHost(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Source Directory</Label>
              <Input value={source} onChange={(e) => setSource(e.target.value)} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setCreateOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleRunBackup}>Run Demo Backup</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Snapshot Detail Dialog */}
      <Dialog open={!!selectedSnap} onOpenChange={(o) => !o && setSelectedSnap(null)}>
        <DialogContent>
          {selectedSnap && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-2">
                  <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                  Snapshot {selectedSnap.id}
                </DialogTitle>
                <DialogDescription>
                  Repository: {selectedSnap.repository} · Host: {selectedSnap.host}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-2 text-xs">
                <div>Source: <span className="font-mono">{selectedSnap.sourceDirectory}</span></div>
                <div>Files: {selectedSnap.fileCount.toLocaleString()}</div>
                <div>Size: {formatBytes(selectedSnap.sizeBytes)}</div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {selectedSnap.tags.map((t) => (
                    <Badge key={t} variant="secondary">
                      {t}
                    </Badge>
                  ))}
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  )
}
