import { useState } from 'react'
import { ShieldAlert } from 'lucide-react'
import { toast } from 'sonner'
import { MOCK_DETECTION_METRICS, MOCK_DETECTION_RULES } from '@/mocks/data'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table'
import { DemoBanner, PageHeader, SeverityBadge } from '@/components/shared/StatusBadge'
import { formatRelativeTime } from '@/lib/utils'
import type { DetectionRule } from '@/types'

export function DetectionPage() {
  const [rules, setRules] = useState<DetectionRule[]>(MOCK_DETECTION_RULES)
  const [selectedRule, setSelectedRule] = useState<DetectionRule>(MOCK_DETECTION_RULES[0])

  const handleToggle = (rule: DetectionRule) => {
    if (rule.status === 'not_configured' || rule.status === 'planned') {
      toast.info('ML Anomaly Scorer is Planned / Not Configured in this release.')
      return
    }
    const nextStatus = rule.status === 'enabled' ? 'disabled' : 'enabled'
    setRules((prev) => prev.map((r) => (r.id === rule.id ? { ...r, status: nextStatus } : r)))
    if (selectedRule.id === rule.id) {
      setSelectedRule({ ...selectedRule, status: nextStatus })
    }
    toast.success(`Rule "${rule.name}" ${nextStatus} (Demo)`)
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Ransomware Detection Engine"
        description="Deterministic behavioural correlation, canary traps, YARA/Sigma rules, and MITRE ATT&CK mapping."
      />

      <DemoBanner />

      {/* Detection Metrics */}
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-5">
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Events Analyzed</div>
            <div className="mt-1 text-xl font-semibold">
              {MOCK_DETECTION_METRICS.totalEventsAnalyzed.toLocaleString()}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Suspicious Events</div>
            <div className="mt-1 text-xl font-semibold text-amber-600 dark:text-amber-400">
              {MOCK_DETECTION_METRICS.suspiciousEvents}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Rules Triggered</div>
            <div className="mt-1 text-xl font-semibold text-red-600 dark:text-red-400">
              {MOCK_DETECTION_METRICS.rulesTriggered}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">False-Positive Reviews</div>
            <div className="mt-1 text-xl font-semibold">
              {MOCK_DETECTION_METRICS.falsePositiveReviewCount}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-xs text-muted-foreground">Detection Latency</div>
            <div className="mt-1 text-xl font-semibold text-emerald-600 dark:text-emerald-400">
              {MOCK_DETECTION_METRICS.detectionLatencyMs} ms
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Rules Table + Detail Panel */}
      <div className="grid grid-cols-1 gap-4 xl:grid-cols-3">
        <Card className="xl:col-span-2">
          <CardHeader>
            <CardTitle>Detection Rules & Methods</CardTitle>
            <CardDescription>
              Select any rule to inspect triggered signals, affected files, and confidence rationale.
            </CardDescription>
          </CardHeader>
          <CardContent className="p-0">
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Rule Name</TableHead>
                  <TableHead>Method</TableHead>
                  <TableHead>Severity</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Last Triggered</TableHead>
                  <TableHead className="text-right">Enabled</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {rules.map((rule) => (
                  <TableRow
                    key={rule.id}
                    onClick={() => setSelectedRule(rule)}
                    className={`cursor-pointer ${
                      selectedRule.id === rule.id ? 'bg-accent/50' : ''
                    }`}
                  >
                    <TableCell>
                      <div className="font-medium text-foreground">{rule.name}</div>
                      <div className="text-[11px] text-muted-foreground line-clamp-1">
                        {rule.description}
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline">{rule.type}</Badge>
                    </TableCell>
                    <TableCell>
                      <SeverityBadge severity={rule.severity} />
                    </TableCell>
                    <TableCell>
                      {rule.status === 'enabled' ? (
                        <Badge variant="success">Enabled</Badge>
                      ) : rule.status === 'disabled' ? (
                        <Badge variant="muted">Disabled</Badge>
                      ) : (
                        <Badge variant="warning">Not Configured</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-muted-foreground whitespace-nowrap">
                      {rule.lastTriggered ? formatRelativeTime(rule.lastTriggered) : 'Never'}
                    </TableCell>
                    <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                      <Switch
                        checked={rule.status === 'enabled'}
                        disabled={rule.status === 'not_configured' || rule.status === 'planned'}
                        onCheckedChange={() => handleToggle(rule)}
                      />
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>

        {/* Rule Evidence Detail Panel */}
        <Card>
          <CardHeader>
            <div className="flex items-center gap-2">
              <ShieldAlert className="h-4 w-4 text-primary" />
              <CardTitle>Detection Evidence</CardTitle>
            </div>
            <CardDescription>{selectedRule.name}</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4 text-xs">
            <div className="rounded-md border bg-secondary/40 p-3">
              <div className="font-semibold text-foreground mb-1">Summary</div>
              <p className="text-muted-foreground leading-relaxed">
                {selectedRule.evidence.summary}
              </p>
            </div>

            <div>
              <div className="font-semibold mb-1.5">Confidence Explanation</div>
              <p className="text-muted-foreground leading-relaxed">
                {selectedRule.evidence.confidenceExplanation}
              </p>
            </div>

            <div>
              <div className="font-semibold mb-1.5">Triggered Signals</div>
              {selectedRule.evidence.triggeredSignals.length === 0 ? (
                <p className="text-muted-foreground">No signals recorded.</p>
              ) : (
                <ul className="list-disc pl-4 space-y-1 text-muted-foreground">
                  {selectedRule.evidence.triggeredSignals.map((sig) => (
                    <li key={sig}>{sig}</li>
                  ))}
                </ul>
              )}
            </div>

            <div>
              <div className="font-semibold mb-1">Related Process</div>
              <div className="font-mono text-[11px] rounded bg-secondary px-2 py-1">
                {selectedRule.evidence.relatedProcess}
              </div>
            </div>

            <div>
              <div className="font-semibold mb-1.5">MITRE ATT&CK Mapping</div>
              <div className="flex flex-wrap gap-1.5">
                {selectedRule.mitreAttack.map((m) => (
                  <Badge key={m} variant="info">
                    {m}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
