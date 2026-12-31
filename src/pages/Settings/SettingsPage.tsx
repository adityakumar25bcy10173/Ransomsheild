import { useState } from 'react'
import { toast } from 'sonner'
import { useAppStore } from '@/stores/appStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { DemoBanner, PageHeader } from '@/components/shared/StatusBadge'

const RBAC_USERS = [
  { name: 'Aarav Sharma', email: 'a.sharma@corp.local', role: 'Security Administrator', status: 'Active' },
  { name: 'Maya Rodriguez', email: 'm.rodriguez@corp.local', role: 'SOC Analyst', status: 'Active' },
  { name: 'svc-restic', email: 'svc-restic@corp.local', role: 'Backup Operator', status: 'Service Account' },
]

export function SettingsPage() {
  const { theme, setTheme } = useAppStore()
  const [orgName, setOrgName] = useState('Acme Corp — Windows Fleet')
  const [etwEnabled, setEtwEnabled] = useState(true)
  const [sysmonEnabled, setSysmonEnabled] = useState(true)
  const [emailAlerts, setEmailAlerts] = useState(true)

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings & Administration"
        description="Console preferences, monitoring configuration, notification routing, and RBAC."
      />

      <DemoBanner />

      <Tabs defaultValue="general">
        <TabsList>
          <TabsTrigger value="general">General</TabsTrigger>
          <TabsTrigger value="monitoring">Monitoring Config</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="rbac">Users & RBAC</TabsTrigger>
        </TabsList>

        <TabsContent value="general">
          <Card>
            <CardHeader>
              <CardTitle>General Console Settings</CardTitle>
              <CardDescription>Organization identity and default UI appearance</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 max-w-lg text-xs">
              <div className="space-y-1.5">
                <Label>Environment Name</Label>
                <Input value={orgName} onChange={(e) => setOrgName(e.target.value)} />
              </div>
              <div className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <div className="font-medium">Dark Mode</div>
                  <div className="text-muted-foreground">Default theme is Light Mode</div>
                </div>
                <Switch
                  checked={theme === 'dark'}
                  onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                />
              </div>
              <Button size="sm" onClick={() => toast.success('General settings saved (Demo)')}>
                Save Changes
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="monitoring">
          <Card>
            <CardHeader>
              <CardTitle>Windows Telemetry Collectors</CardTitle>
              <CardDescription>Enable or pause local Windows event providers</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 max-w-lg text-xs">
              <div className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <div className="font-medium">Sysmon Process & File Events</div>
                  <div className="text-muted-foreground">Event IDs 1, 3, 11, 23</div>
                </div>
                <Switch checked={sysmonEnabled} onCheckedChange={setSysmonEnabled} />
              </div>
              <div className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <div className="font-medium">ETW Kernel & Threat-Intel Stream</div>
                  <div className="text-muted-foreground">High-throughput memory & I/O events</div>
                </div>
                <Switch checked={etwEnabled} onCheckedChange={setEtwEnabled} />
              </div>
              <Button size="sm" onClick={() => toast.success('Monitoring config saved (Demo)')}>
                Apply Collector Config
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader>
              <CardTitle>Alert Routing</CardTitle>
              <CardDescription>Configure critical incident and backup failure notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 max-w-lg text-xs">
              <div className="flex items-center justify-between rounded-md border p-3">
                <div>
                  <div className="font-medium">Email Critical Security & Backup Alerts</div>
                  <div className="text-muted-foreground">Deliver to soc-oncall@corp.local</div>
                </div>
                <Switch checked={emailAlerts} onCheckedChange={setEmailAlerts} />
              </div>
              <Button size="sm" onClick={() => toast.success('Notification preferences saved (Demo)')}>
                Save Preferences
              </Button>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="rbac">
          <Card>
            <CardHeader>
              <CardTitle>User Management & RBAC Permissions</CardTitle>
              <CardDescription>Role-based access for incident containment and recovery approval</CardDescription>
            </CardHeader>
            <CardContent className="space-y-2.5 text-xs">
              {RBAC_USERS.map((u) => (
                <div
                  key={u.email}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-md border p-3"
                >
                  <div>
                    <div className="font-medium">{u.name}</div>
                    <div className="font-mono text-[11px] text-muted-foreground">{u.email}</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <Badge variant="info">{u.role}</Badge>
                    <Badge variant="success">{u.status}</Badge>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
