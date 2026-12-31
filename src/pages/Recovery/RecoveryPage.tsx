import { useState } from 'react'
import { CheckCircle2, HardDriveDownload, ShieldAlert } from 'lucide-react'
import { toast } from 'sonner'
import { MOCK_ENDPOINTS, MOCK_SNAPSHOTS } from '@/mocks/data'
import { recoveryService } from '@/services/recovery/recoveryService'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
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
import { formatBytes, formatRelativeTime } from '@/lib/utils'
import type { RecoveryOperation } from '@/types'

const WIZARD_STEPS = [
  '1. Endpoint',
  '2. Snapshot',
  '3. Files/Folders',
  '4. Staging Path',
  '5. Review',
  '6. Confirm Restore',
  '7. Verification',
]

export function RecoveryPage() {
  const [step, setStep] = useState(1)
  const [endpoint, setEndpoint] = useState('WS-FIN-011')
  const [snapshotId, setSnapshotId] = useState('snp-8a91f20c')
  const [selectionScope, setSelectionScope] = useState('All files in snapshot (14,820 files)')
  const [destination, setDestination] = useState('D:\\Recovery_Staging\\WS-FIN-011\\2026-12-30')
  const [operations, setOperations] = useState<RecoveryOperation[]>([])
  const [loadedHistory, setLoadedHistory] = useState(false)
  const [latestResult, setLatestResult] = useState<RecoveryOperation | null>(null)

  if (!loadedHistory) {
    setLoadedHistory(true)
    recoveryService.getOperations().then(setOperations)
  }

  const chosenSnap = MOCK_SNAPSHOTS.find((s) => s.id === snapshotId) ?? MOCK_SNAPSHOTS[0]

  const handleConfirmRestore = async () => {
    const op = await recoveryService.runDemoRestore({
      endpoint,
      snapshotId,
      destinationPath: destination,
      fileCount: chosenSnap.fileCount || 14820,
      expectedSizeBytes: chosenSnap.sizeBytes || 18420000000,
    })
    setLatestResult(op)
    setOperations((prev) => [op, ...prev])
    setStep(7)
    toast.success(`Demo restore ${op.id} completed to staging location and verified.`)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Recovery Center"
        description="Guided 7-step staged recovery workflow. Always restore to an isolated staging path before approving copy-back."
      />

      <DemoBanner />

      <div className="flex items-start gap-2.5 rounded-md border border-amber-200 bg-amber-50/70 px-3.5 py-2.5 text-xs text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/25 dark:text-amber-200">
        <ShieldAlert className="h-4 w-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
        <span>
          <strong>Safe Recovery Policy:</strong> RansomShield enforces restoring snapshots to a
          separate staging location and running SHA-256 / BLAKE3 verification before any copy-back
          to the live directory is approved.
        </span>
      </div>

      {/* 7-Step Recovery Wizard */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <HardDriveDownload className="h-4 w-4 text-primary" />
            Staged Recovery Wizard
          </CardTitle>
          <CardDescription>Step {step} of 7</CardDescription>
          <div className="flex flex-wrap gap-1.5 pt-2">
            {WIZARD_STEPS.map((label, i) => {
              const idx = i + 1
              return (
                <button
                  key={label}
                  onClick={() => idx <= 6 && setStep(idx)}
                  className={`rounded-md px-2.5 py-1 text-[11px] font-medium transition-colors cursor-pointer ${
                    step === idx
                      ? 'bg-primary text-primary-foreground'
                      : step > idx
                        ? 'bg-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                        : 'bg-secondary text-muted-foreground'
                  }`}
                >
                  {label}
                </button>
              )
            })}
          </div>
        </CardHeader>

        <CardContent className="space-y-4">
          {step === 1 && (
            <div className="space-y-2 max-w-md">
              <Label>Select Target Endpoint</Label>
              <Select value={endpoint} onValueChange={setEndpoint}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MOCK_ENDPOINTS.map((ep) => (
                    <SelectItem key={ep.id} value={ep.hostname}>
                      {ep.hostname} — {ep.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-2 max-w-lg">
              <Label>Select Trusted Recovery Point (Snapshot)</Label>
              <Select value={snapshotId} onValueChange={setSnapshotId}>
                <SelectTrigger>
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  {MOCK_SNAPSHOTS.filter((s) => s.status !== 'failed').map((s) => (
                    <SelectItem key={s.id} value={s.id}>
                      {s.id} · {s.host} · {s.sourceDirectory} ({formatBytes(s.sizeBytes)})
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-2 max-w-lg">
              <Label>Select Files or Folders to Restore</Label>
              <Input value={selectionScope} onChange={(e) => setSelectionScope(e.target.value)} />
              <p className="text-[11px] text-muted-foreground">
                Source: <span className="font-mono">{chosenSnap.sourceDirectory}</span>
              </p>
            </div>
          )}

          {step === 4 && (
            <div className="space-y-2 max-w-lg">
              <Label>Separate Recovery Staging Destination</Label>
              <Input value={destination} onChange={(e) => setDestination(e.target.value)} />
              <p className="text-[11px] text-muted-foreground">
                Must differ from original path ({chosenSnap.sourceDirectory}) to prevent overwriting
                forensic evidence.
              </p>
            </div>
          )}

          {step === 5 && (
            <div className="rounded-md border bg-secondary/40 p-4 space-y-1.5 text-xs">
              <div className="font-semibold text-sm mb-2">Review Recovery Plan</div>
              <div>Endpoint: <span className="font-mono">{endpoint}</span></div>
              <div>Snapshot: <span className="font-mono">{snapshotId}</span></div>
              <div>Scope: {selectionScope}</div>
              <div>Staging Destination: <span className="font-mono">{destination}</span></div>
              <div>Expected Data Size: {formatBytes(chosenSnap.sizeBytes)}</div>
            </div>
          )}

          {step === 6 && (
            <div className="rounded-md border border-blue-200 bg-blue-50/50 p-4 space-y-2 text-xs dark:border-blue-900/60 dark:bg-blue-950/20">
              <div className="font-semibold">Confirm Demo Restore Operation</div>
              <p className="text-muted-foreground">
                Clicking "Execute Demo Restore" will simulate restoring {chosenSnap.fileCount.toLocaleString()}{' '}
                files to <span className="font-mono">{destination}</span> and running SHA-256 + BLAKE3
                integrity verification.
              </p>
            </div>
          )}

          {step === 7 && latestResult && (
            <div className="rounded-md border border-emerald-200 bg-emerald-50/50 p-4 space-y-2 text-xs dark:border-emerald-900/60 dark:bg-emerald-950/20">
              <div className="flex items-center gap-2 font-semibold text-emerald-700 dark:text-emerald-400">
                <CheckCircle2 className="h-4 w-4" />
                Verification Results — {latestResult.id}
              </div>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                <div>
                  <div className="text-muted-foreground">Files Restored</div>
                  <div className="font-semibold">{latestResult.fileCount.toLocaleString()}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Data Size</div>
                  <div className="font-semibold">{formatBytes(latestResult.expectedSizeBytes)}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Missing Files</div>
                  <div className="font-semibold">{latestResult.missingFiles}</div>
                </div>
                <div>
                  <div className="text-muted-foreground">Integrity</div>
                  <Badge variant="success">SHA-256 Verified</Badge>
                </div>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between pt-2">
            <Button
              variant="outline"
              size="sm"
              disabled={step === 1}
              onClick={() => setStep((s) => Math.max(1, s - 1))}
            >
              Back
            </Button>
            {step < 6 ? (
              <Button size="sm" onClick={() => setStep((s) => s + 1)}>
                Continue
              </Button>
            ) : step === 6 ? (
              <Button size="sm" onClick={handleConfirmRestore}>
                Execute Demo Restore
              </Button>
            ) : (
              <Button size="sm" variant="outline" onClick={() => setStep(1)}>
                Start Another Recovery
              </Button>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Restore History */}
      <Card>
        <CardHeader>
          <CardTitle>Restore History</CardTitle>
          <CardDescription>Recent staged recovery operations and verification status</CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Recovery ID</TableHead>
                <TableHead>Endpoint</TableHead>
                <TableHead>Snapshot</TableHead>
                <TableHead>Staging Destination</TableHead>
                <TableHead>Files / Size</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Verification</TableHead>
                <TableHead>Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {operations.map((op) => (
                <TableRow key={op.id}>
                  <TableCell className="font-mono text-[11px] font-semibold">{op.id}</TableCell>
                  <TableCell className="font-mono text-[11px]">{op.endpoint}</TableCell>
                  <TableCell className="font-mono text-[11px]">{op.snapshotId}</TableCell>
                  <TableCell className="font-mono text-[11px] max-w-[220px] truncate">
                    {op.destinationPath}
                  </TableCell>
                  <TableCell>
                    {op.fileCount.toLocaleString()} ({formatBytes(op.expectedSizeBytes)})
                  </TableCell>
                  <TableCell className="text-muted-foreground">{op.duration}</TableCell>
                  <TableCell>
                    <Badge
                      variant={op.verificationStatus === 'verified' ? 'success' : 'warning'}
                      className="capitalize"
                    >
                      {op.verificationStatus}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatRelativeTime(op.timestamp)}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  )
}
