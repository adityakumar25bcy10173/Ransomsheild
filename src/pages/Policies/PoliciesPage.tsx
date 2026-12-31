import { useState } from 'react'
import { toast } from 'sonner'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DemoBanner, PageHeader } from '@/components/shared/StatusBadge'

export function PoliciesPage() {
  const [hourlyRetention, setHourlyRetention] = useState('24')
  const [dailyRetention, setDailyRetention] = useState('14')
  const [canaryEnabled, setCanaryEnabled] = useState(true)
  const [renameThreshold, setRenameThreshold] = useState('25')
  const [requireCopyBackApproval, setRequireCopyBackApproval] = useState(true)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Security & Backup Policies"
        description="Configure backup schedules, retention windows, detection thresholds, and containment guardrails."
      />

      <DemoBanner />

      <Tabs defaultValue="backup">
        <TabsList>
          <TabsTrigger value="backup">Backup & Retention</TabsTrigger>
          <TabsTrigger value="detection">Detection Policies</TabsTrigger>
          <TabsTrigger value="containment">Containment Guardrails</TabsTrigger>
        </TabsList>

        <TabsContent value="backup">
          <Card>
            <CardHeader>
              <CardTitle>Restic Retention & Schedule Policy</CardTitle>
              <CardDescription>Default snapshot lifecycle applied to managed Windows endpoints</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 max-w-lg text-xs">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <Label>Keep Hourly Snapshots</Label>
                  <Input
                    value={hourlyRetention}
                    onChange={(e) => setHourlyRetention(e.target.value)}
                  />
                </div>
                <div className="space-y-1.5">
                  <Label>Keep Daily Snapshots</Label>
                  <Input
                    value={dailyRetention}
                    onChange={(e) => setDailyRetention(e.target.value)}
                  />
                </div>
              </div>
              <Button
                size="sm"
                onClick={() => toast.success('Backup & retention policy saved (Demo)')}
              >
                Save Retention Policy
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="detection">
          <Card>
            <CardHeader>
              <CardTitle>Behavioural Detection Thresholds</CardTitle>
              <CardDescription>Tune sensitivity for rename bursts and decoy canary traps</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 max-w-lg text-xs">
              <div className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <div className="font-medium">Canary Decoy File Monitoring</div>
                  <div className="text-muted-foreground">
                    Place hidden decoy files in protected folders
                  </div>
                </div>
                <Switch checked={canaryEnabled} onCheckedChange={setCanaryEnabled} />
              </div>
              <div className="space-y-1.5">
                <Label>Rename Burst Threshold (files / 5 sec)</Label>
                <Input
                  value={renameThreshold}
                  onChange={(e) => setRenameThreshold(e.target.value)}
                />
              </div>
              <Button size="sm" onClick={() => toast.success('Detection policy saved (Demo)')}>
                Save Detection Policy
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="containment">
          <Card>
            <CardHeader>
              <CardTitle>Safe Recovery & Containment Guardrails</CardTitle>
              <CardDescription>Prevent destructive actions without explicit verification</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 max-w-lg text-xs">
              <div className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <div className="font-medium">Require Separate Staging Before Copy-Back</div>
                  <div className="text-muted-foreground">
                    Enforces SHA-256 verification before overwriting live directories
                  </div>
                </div>
                <Switch
                  checked={requireCopyBackApproval}
                  onCheckedChange={setRequireCopyBackApproval}
                />
              </div>
              <Button size="sm" onClick={() => toast.success('Containment guardrails updated (Demo)')}>
                Save Guardrails
              </Button>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
