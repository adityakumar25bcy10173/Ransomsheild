import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip as RechartsTooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { AlertCircle, CheckCircle2, Clock, ShieldCheck } from 'lucide-react'
import { MOCK_READINESS_REPORT } from '@/mocks/data'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { DemoBanner, PageHeader } from '@/components/shared/StatusBadge'

export function ReadinessPage() {
  const report = MOCK_READINESS_REPORT

  return (
    <div className="space-y-6">
      <PageHeader
        title="Recovery Readiness"
        description="Evidence-based ransomware recoverability posture, RTO/RPO measurements, and coverage gaps."
      />

      <DemoBanner
        label="Illustrative Demo Score"
        description="87/100 is illustrative demo data. In production, the backend computes a deterministic, evidence-based score."
      />

      {/* Top Hero Score + Trend Chart */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Recovery Readiness Score</CardTitle>
            <CardDescription>Deterministic evidence breakdown (Demo)</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-baseline gap-2">
              <span className="text-5xl font-bold tracking-tight text-emerald-600 dark:text-emerald-400">
                {report.overallScore}
              </span>
              <span className="text-lg text-muted-foreground">/ 100</span>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="rounded-md border p-2.5">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <Clock className="h-3.5 w-3.5" />
                  Measured RTO
                </div>
                <div className="mt-1 text-base font-semibold">{report.measuredRtoMinutes} min</div>
              </div>
              <div className="rounded-md border p-2.5">
                <div className="flex items-center gap-1 text-muted-foreground">
                  <ShieldCheck className="h-3.5 w-3.5" />
                  Measured RPO
                </div>
                <div className="mt-1 text-base font-semibold">{report.measuredRpoMinutes} min</div>
              </div>
            </div>
            <div className="rounded-md bg-secondary/50 p-2.5 text-xs">
              <span className="text-muted-foreground">Latest usable backup: </span>
              <span className="font-mono font-semibold">{report.usableBackupId}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Historical Readiness Trend</CardTitle>
            <CardDescription>30-day progression of verified recovery confidence</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={report.trendHistory} margin={{ top: 8, right: 12, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" vertical={false} />
                  <XAxis
                    dataKey="date"
                    tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <YAxis
                    domain={[60, 100]}
                    tick={{ fontSize: 11, fill: 'var(--muted-foreground)' }}
                    axisLine={false}
                    tickLine={false}
                  />
                  <RechartsTooltip
                    contentStyle={{
                      backgroundColor: 'var(--card)',
                      borderColor: 'var(--border)',
                      borderRadius: '8px',
                      fontSize: '12px',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="score"
                    name="Readiness Score"
                    stroke="#10b981"
                    strokeWidth={2.5}
                    dot={{ r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Factor Breakdown */}
      <Card>
        <CardHeader>
          <CardTitle>Readiness Factor Breakdown</CardTitle>
          <CardDescription>Each factor is backed by verifiable backup, check, and drill evidence</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 gap-3 md:grid-cols-2">
          {report.factors.map((f) => (
            <div key={f.id} className="rounded-md border p-3.5 space-y-2 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-foreground">{f.name}</span>
                <Badge variant={f.status === 'healthy' ? 'success' : 'warning'}>
                  {f.score} / {f.maxScore}
                </Badge>
              </div>
              <p className="text-muted-foreground">{f.evidence}</p>
              {f.gap && (
                <div className="rounded bg-amber-50/70 px-2.5 py-1.5 text-amber-900 dark:bg-amber-950/30 dark:text-amber-300">
                  <strong>Gap:</strong> {f.gap}
                </div>
              )}
              <div className="text-primary font-medium">Recommendation: {f.recommendation}</div>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Protected vs Unprotected vs Missing Evidence */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-1.5 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              What Is Protected
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1.5 text-xs text-muted-foreground">
            {report.protectedSummary.map((item) => (
              <div key={item} className="rounded border px-2.5 py-1.5">
                {item}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-1.5 text-red-600 dark:text-red-400">
              <AlertCircle className="h-4 w-4" />
              What Is Not Protected
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1.5 text-xs text-muted-foreground">
            {report.unprotectedSummary.map((item) => (
              <div key={item} className="rounded border border-red-200/70 px-2.5 py-1.5 dark:border-red-900/50">
                {item}
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-1.5 text-amber-600 dark:text-amber-400">
              <AlertCircle className="h-4 w-4" />
              Missing Evidence
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-1.5 text-xs text-muted-foreground">
            {report.missingEvidence.map((item) => (
              <div key={item} className="rounded border border-amber-200/70 px-2.5 py-1.5 dark:border-amber-900/50">
                {item}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
