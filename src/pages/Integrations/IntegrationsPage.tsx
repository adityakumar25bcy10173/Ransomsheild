import { Plug } from 'lucide-react'
import { toast } from 'sonner'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { DemoBanner, HealthBadge, PageHeader } from '@/components/shared/StatusBadge'

const INTEGRATIONS = [
  {
    name: 'FastAPI Local Control Plane',
    category: 'Backend API',
    status: 'not_configured' as const,
    description: 'REST + WebSocket API at /api/* for live agent orchestration.',
  },
  {
    name: 'Restic Backup Engine',
    category: 'Backup & Snapshots',
    status: 'healthy' as const,
    description: 'Mocked local NAS & S3 Object-Lock repository integration.',
  },
  {
    name: 'Windows Sysmon & ETW Collector',
    category: 'Telemetry',
    status: 'healthy' as const,
    description: 'Structured Windows process, file, and kernel event ingestion.',
  },
  {
    name: 'Webhook / SIEM Forwarder',
    category: 'Alerting',
    status: 'not_configured' as const,
    description: 'Forward high-severity incidents to Slack, Teams, or Splunk HEC.',
  },
]

export function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Integrations"
        description="Connected local engines, repository targets, and external alerting channels."
      />

      <DemoBanner />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {INTEGRATIONS.map((intg) => (
          <Card key={intg.name}>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Plug className="h-4 w-4 text-primary" />
                  <CardTitle>{intg.name}</CardTitle>
                </div>
                <HealthBadge status={intg.status} />
              </div>
              <CardDescription>
                <Badge variant="outline" className="mr-2">
                  {intg.category}
                </Badge>
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-xs">
              <p className="text-muted-foreground">{intg.description}</p>
              <Button
                size="sm"
                variant="outline"
                onClick={() => toast.info(`Opened configuration for ${intg.name} (Demo)`)}
              >
                Configure
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  )
}
