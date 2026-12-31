import { useState } from 'react'
import { AlertTriangle, Check, ShieldCheck, X } from 'lucide-react'
import { toast } from 'sonner'
import { useAppStore } from '@/stores/appStore'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Switch } from '@/components/ui/switch'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog'
import { DemoBanner, PageHeader } from '@/components/shared/StatusBadge'
import { formatRelativeTime } from '@/lib/utils'
import type { ContainmentActionItem } from '@/types'

export function ContainmentPage() {
  const {
    containmentPolicies,
    toggleContainmentPolicy,
    containmentActions,
    resolveContainmentAction,
  } = useAppStore()
  const [confirmTarget, setConfirmTarget] = useState<ContainmentActionItem | null>(null)

  const pending = containmentActions.filter((a) => a.status === 'pending_approval')
  const history = containmentActions.filter((a) => a.status !== 'pending_approval')

  return (
    <div className="space-y-6">
      <PageHeader
        title="Graduated Containment"
        description="Human-in-the-loop containment policies. Never auto-terminates processes on weak or unverified signals."
      />

      <DemoBanner />

      {/* Graduated Response Levels */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
        {containmentPolicies.map((pol, idx) => (
          <Card key={pol.id}>
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <Badge variant={idx >= 2 ? 'warning' : 'info'}>Level {idx + 1}</Badge>
                <Switch
                  checked={pol.enabled}
                  onCheckedChange={() => {
                    toggleContainmentPolicy(pol.id)
                    toast.info(`Updated policy "${pol.name}" (Demo)`)
                  }}
                />
              </div>
              <CardTitle className="pt-2">{pol.name}</CardTitle>
              <CardDescription>{pol.triggerCondition}</CardDescription>
            </CardHeader>
            <CardContent className="text-xs text-muted-foreground space-y-2">
              <p>{pol.description}</p>
              <div className="pt-1 font-medium text-foreground">
                {pol.requiresApproval ? 'Requires Operator Approval' : 'Automated / Non-disruptive'}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Pending Approvals */}
      <Card>
        <CardHeader>
          <CardTitle>Pending Containment Approvals ({pending.length})</CardTitle>
          <CardDescription>
            Disruptive actions (process freeze, SMB/host isolation) require explicit operator confirmation.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {pending.length === 0 ? (
            <div className="flex items-center gap-2 rounded-md border p-4 text-xs text-muted-foreground">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              No pending containment approvals.
            </div>
          ) : (
            pending.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-3 rounded-md border border-amber-200 bg-amber-50/40 p-4 sm:flex-row sm:items-center sm:justify-between dark:border-amber-900/60 dark:bg-amber-950/15"
              >
                <div className="space-y-1 text-xs">
                  <div className="flex items-center gap-2">
                    <Badge variant="warning">Pending Approval</Badge>
                    <span className="font-mono text-[11px]">{item.incidentId}</span>
                    <span className="text-muted-foreground">· {item.endpoint}</span>
                  </div>
                  <div className="font-semibold text-foreground">{item.actionRequested}</div>
                  <div className="text-muted-foreground">
                    Process: <span className="font-mono">{item.process}</span> · Reason: {item.reason}
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      resolveContainmentAction(item.id, 'rejected')
                      toast.info(`Containment request ${item.id} rejected (Demo)`)
                    }}
                  >
                    <X className="h-3.5 w-3.5" />
                    Reject
                  </Button>
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={() => setConfirmTarget(item)}
                  >
                    <Check className="h-3.5 w-3.5" />
                    Approve & Contain
                  </Button>
                </div>
              </div>
            ))
          )}
        </CardContent>
      </Card>

      {/* Containment History */}
      <Card>
        <CardHeader>
          <CardTitle>Containment History</CardTitle>
          <CardDescription>Previously executed or rejected containment actions</CardDescription>
        </CardHeader>
        <CardContent className="space-y-2">
          {history.map((item) => (
            <div
              key={item.id}
              className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-md border p-3 text-xs"
            >
              <div>
                <div className="font-medium text-foreground">{item.actionRequested}</div>
                <div className="text-muted-foreground">
                  {item.endpoint} · {item.process} · Requested by {item.requestedBy} (
                  {formatRelativeTime(item.requestedAt)})
                </div>
              </div>
              <Badge variant={item.status === 'executed' ? 'success' : 'muted'} className="capitalize">
                {item.status}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>

      {/* Confirmation Dialog */}
      <Dialog open={!!confirmTarget} onOpenChange={(o) => !o && setConfirmTarget(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle className="flex items-center gap-2 text-red-600 dark:text-red-400">
              <AlertTriangle className="h-4 w-4" />
              Confirm Disruptive Containment (Demo)
            </DialogTitle>
            <DialogDescription>
              This will simulate suspending {confirmTarget?.process} and isolating{' '}
              {confirmTarget?.endpoint}. No real OS process or network adapter will be modified.
            </DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button variant="outline" onClick={() => setConfirmTarget(null)}>
              Cancel
            </Button>
            <Button
              variant="destructive"
              onClick={() => {
                if (confirmTarget) {
                  resolveContainmentAction(confirmTarget.id, 'approved')
                  toast.success(`Demo containment executed for ${confirmTarget.endpoint}`)
                  setConfirmTarget(null)
                }
              }}
            >
              Confirm Containment
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
