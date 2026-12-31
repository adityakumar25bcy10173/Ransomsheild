import { CheckCircle2, FileCheck2 } from 'lucide-react'
import { toast } from 'sonner'
import { MOCK_VERIFICATION_FILES, MOCK_VERIFICATION_RUNS } from '@/mocks/data'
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
import { DemoBanner, PageHeader } from '@/components/shared/StatusBadge'
import { formatRelativeTime } from '@/lib/utils'

export function VerificationPage() {
  const latestRun = MOCK_VERIFICATION_RUNS[0]

  return (
    <div className="space-y-6">
      <PageHeader
        title="Recovery Integrity Verification"
        description="Cryptographic SHA-256 and optional BLAKE3 manifest verification of staged restores."
        actions={
          <Button
            size="sm"
            onClick={() => toast.success('Demo SHA-256 + BLAKE3 manifest verification completed.')}
          >
            <FileCheck2 className="h-3.5 w-3.5" />
            Re-Verify Manifest (Demo)
          </Button>
        }
      />

      <DemoBanner />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Hash Manifest</div>
            <div className="mt-1.5">
              <Badge variant="success">
                <CheckCircle2 className="h-3 w-3" />
                Valid ({latestRun.algorithm})
              </Badge>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Verified Files</div>
            <div className="mt-1 text-xl font-semibold text-emerald-600 dark:text-emerald-400">
              {latestRun.verifiedCount.toLocaleString()}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Failed Files</div>
            <div className="mt-1 text-xl font-semibold">{latestRun.failedCount}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Missing Files</div>
            <div className="mt-1 text-xl font-semibold text-amber-600 dark:text-amber-400">
              1 (Historical)
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Modified Files</div>
            <div className="mt-1 text-xl font-semibold text-amber-600 dark:text-amber-400">
              1 (Historical)
            </div>
          </CardContent>
        </Card>
      </div>

      {/* File Hash Comparison Table */}
      <Card>
        <CardHeader>
          <CardTitle>Hash Comparison Table</CardTitle>
          <CardDescription>
            Expected snapshot manifest hashes compared against restored staging files
          </CardDescription>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>File Path</TableHead>
                <TableHead>Expected SHA-256</TableHead>
                <TableHead>Restored SHA-256</TableHead>
                <TableHead>BLAKE3</TableHead>
                <TableHead>Result</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_VERIFICATION_FILES.map((f) => (
                <TableRow key={f.id}>
                  <TableCell className="font-mono text-[11px] font-medium">{f.filePath}</TableCell>
                  <TableCell className="font-mono text-[11px] text-muted-foreground">
                    {f.expectedSha256}
                  </TableCell>
                  <TableCell className="font-mono text-[11px] text-muted-foreground">
                    {f.restoredSha256}
                  </TableCell>
                  <TableCell>
                    <Badge variant={f.blake3Match ? 'success' : 'warning'}>
                      {f.blake3Match ? 'Match' : 'Mismatch'}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <Badge
                      variant={
                        f.result === 'verified'
                          ? 'success'
                          : f.result === 'modified'
                            ? 'warning'
                            : 'critical'
                      }
                      className="capitalize"
                    >
                      {f.result}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Verification History */}
      <Card>
        <CardHeader>
          <CardTitle>Verification History</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Run ID</TableHead>
                <TableHead>Snapshot</TableHead>
                <TableHead>Target Path</TableHead>
                <TableHead>Algorithm</TableHead>
                <TableHead>Manifest Status</TableHead>
                <TableHead>Time</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {MOCK_VERIFICATION_RUNS.map((r) => (
                <TableRow key={r.id}>
                  <TableCell className="font-mono text-[11px]">{r.id}</TableCell>
                  <TableCell className="font-mono text-[11px]">{r.snapshotId}</TableCell>
                  <TableCell className="font-mono text-[11px]">{r.targetPath}</TableCell>
                  <TableCell>{r.algorithm}</TableCell>
                  <TableCell>
                    <Badge variant={r.manifestStatus === 'valid' ? 'success' : 'warning'}>
                      {r.manifestStatus === 'valid' ? 'Valid' : 'Mismatch'}
                    </Badge>
                  </TableCell>
                  <TableCell className="text-muted-foreground">
                    {formatRelativeTime(r.timestamp)}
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
