import { useState } from 'react'
import { FolderLock, FolderX, Play, Plus, Settings2, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { useAppStore } from '@/stores/appStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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
import type { ProtectedFolder } from '@/types'

export function ProtectionPage() {
  const { protectedFolders, addProtectedFolder, removeProtectedFolder, updateFolderPolicy } =
    useAppStore()
  const [addOpen, setAddOpen] = useState(false)
  const [editTarget, setEditTarget] = useState<ProtectedFolder | null>(null)
  const [newPath, setNewPath] = useState('C:\\Users\\Executive\\Documents')
  const [newEndpoint, setNewEndpoint] = useState('WS-FIN-011')
  const [newPolicy, setNewPolicy] = useState('Critical Financial Hourly')
  const [newFreq, setNewFreq] = useState('Every 1 hour')

  const protectedCount = protectedFolders.filter((f) => f.protected).length
  const unprotectedCount = protectedFolders.length - protectedCount
  const coveragePct = Math.round((protectedCount / Math.max(protectedFolders.length, 1)) * 100)

  const handleAdd = () => {
    if (!newPath.trim()) return
    addProtectedFolder({
      path: newPath.trim(),
      endpoint: newEndpoint,
      protected: true,
      backupPolicyName: newPolicy,
      fileCount: 840,
      sizeBytes: 3200000000,
      lastBackup: new Date().toISOString(),
      nextBackup: '2026-12-30T03:00:00Z',
      frequency: newFreq,
      repositoryStatus: 'healthy',
      protectionStatus: 'active',
    })
    toast.success(`Added protected folder ${newPath} (Demo)`)
    setAddOpen(false)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Folder Protection & Coverage"
        description="Manage monitored Windows directories, canary placement, and Restic backup policies."
        actions={
          <>
            <Button
              variant="outline"
              size="sm"
              onClick={() => toast.info('Demo backup run queued for all protected folders.')}
            >
              <Play className="h-3.5 w-3.5" />
              Run Backup Now
            </Button>
            <Button size="sm" onClick={() => setAddOpen(true)}>
              <Plus className="h-3.5 w-3.5" />
              Add Folder
            </Button>
          </>
        }
      />

      <DemoBanner />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Protection Coverage</div>
            <div className="mt-1.5 text-2xl font-semibold text-primary">{coveragePct}%</div>
            <div className="mt-1 text-[11px] text-muted-foreground">
              {protectedCount} protected · {unprotectedCount} unprotected
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Last Successful Backup</div>
            <div className="mt-1.5 text-2xl font-semibold">42m ago</div>
            <div className="mt-1 text-[11px] text-muted-foreground">snp-8a91f20c verified</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Next Scheduled Backup</div>
            <div className="mt-1.5 text-2xl font-semibold">18m</div>
            <div className="mt-1 text-[11px] text-muted-foreground">Hourly Finance Policy</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Repository Status</div>
            <div className="mt-2">
              <HealthBadge status="healthy" />
            </div>
            <div className="mt-1 text-[11px] text-muted-foreground">Primary-Local-NAS</div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Monitored & Unprotected Directories</CardTitle>
          <CardDescription>
            Directories marked Unprotected do not have canary traps or scheduled Restic snapshots.
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Status</TableHead>
                <TableHead>Directory Path</TableHead>
                <TableHead>Endpoint</TableHead>
                <TableHead>Backup Policy</TableHead>
                <TableHead>Frequency</TableHead>
                <TableHead>Data Size</TableHead>
                <TableHead>Last Backup</TableHead>
                <TableHead>Repo</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {protectedFolders.map((folder) => (
                <TableRow
                  key={folder.id}
                  className={!folder.protected ? 'bg-amber-50/40 dark:bg-amber-950/15' : undefined}
                >
                  <TableCell>
                    {folder.protected ? (
                      <Badge variant="success">
                        <FolderLock className="h-3 w-3" />
                        Protected
                      </Badge>
                    ) : (
                      <Badge variant="critical">
                        <FolderX className="h-3 w-3" />
                        Unprotected
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell className="font-mono text-[11px] font-medium">
                    {folder.path}
                  </TableCell>
                  <TableCell className="font-mono text-[11px]">{folder.endpoint}</TableCell>
                  <TableCell>{folder.backupPolicyName}</TableCell>
                  <TableCell className="text-muted-foreground">{folder.frequency}</TableCell>
                  <TableCell>{formatBytes(folder.sizeBytes)}</TableCell>
                  <TableCell className="text-muted-foreground">
                    {folder.lastBackup === 'Never'
                      ? 'Never'
                      : formatRelativeTime(folder.lastBackup)}
                  </TableCell>
                  <TableCell>
                    <HealthBadge status={folder.repositoryStatus} />
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="inline-flex items-center gap-1">
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => {
                          setEditTarget(folder)
                          setNewPolicy(
                            folder.backupPolicyName === 'Unassigned'
                              ? 'Standard Workstation 4h'
                              : folder.backupPolicyName,
                          )
                          setNewFreq(folder.frequency === 'None' ? 'Every 4 hours' : folder.frequency)
                        }}
                      >
                        <Settings2 className="h-3.5 w-3.5" />
                        {folder.protected ? 'Edit' : 'Configure'}
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        className="h-8 w-8 text-muted-foreground hover:text-red-600"
                        onClick={() => {
                          removeProtectedFolder(folder.id)
                          toast.info(`Removed ${folder.path} from watch list (Demo)`)
                        }}
                        aria-label="Remove folder"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Add Folder Dialog */}
      <Dialog open={addOpen} onOpenChange={setAddOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add Protected Folder</DialogTitle>
            <DialogDescription>
              Register a Windows directory for NTFS monitoring, canary protection, and Restic snapshots.
            </DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div className="space-y-1.5">
              <Label>Windows Directory Path</Label>
              <Input value={newPath} onChange={(e) => setNewPath(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Target Endpoint</Label>
              <Input value={newEndpoint} onChange={(e) => setNewEndpoint(e.target.value)} />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label>Policy Name</Label>
                <Input value={newPolicy} onChange={(e) => setNewPolicy(e.target.value)} />
              </div>
              <div className="space-y-1.5">
                <Label>Backup Frequency</Label>
                <Input value={newFreq} onChange={(e) => setNewFreq(e.target.value)} />
              </div>
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setAddOpen(false)}>
              Cancel
            </Button>
            <Button onClick={handleAdd}>Save Folder</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Edit Policy Dialog */}
      <Dialog open={!!editTarget} onOpenChange={(o) => !o && setEditTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Configure Backup Policy</DialogTitle>
            <DialogDescription>{editTarget?.path}</DialogDescription>
          </DialogHeader>
          <div className="space-y-3 py-2">
            <div className="space-y-1.5">
              <Label>Policy Name</Label>
              <Input value={newPolicy} onChange={(e) => setNewPolicy(e.target.value)} />
            </div>
            <div className="space-y-1.5">
              <Label>Backup Frequency</Label>
              <Input value={newFreq} onChange={(e) => setNewFreq(e.target.value)} />
            </div>
          </div>
          <DialogFooter>
            <Button variant="outline" onClick={() => setEditTarget(null)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (editTarget) {
                  updateFolderPolicy(editTarget.id, newPolicy, newFreq)
                  toast.success('Folder protection policy updated (Demo)')
                  setEditTarget(null)
                }
              }}
            >
              Apply Policy
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
