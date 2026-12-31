import { Navigate, Route, Routes } from 'react-router-dom'
import { useAppStore } from '@/stores/appStore'
import { AppLayout } from '@/components/layout/AppLayout'
import { OverviewPage } from '@/pages/Overview/OverviewPage'
import { ProtectionPage } from '@/pages/Protection/ProtectionPage'
import { EndpointsPage } from '@/pages/Endpoints/EndpointsPage'
import { MonitoringPage } from '@/pages/Monitoring/MonitoringPage'
import { DetectionPage } from '@/pages/Detection/DetectionPage'
import { IncidentsPage } from '@/pages/Incidents/IncidentsPage'
import { ContainmentPage } from '@/pages/Containment/ContainmentPage'
import { BackupsPage } from '@/pages/Backups/BackupsPage'
import { RecoveryPage } from '@/pages/Recovery/RecoveryPage'
import { VerificationPage } from '@/pages/Verification/VerificationPage'
import { ReadinessPage } from '@/pages/Readiness/ReadinessPage'
import { AuditLogsPage } from '@/pages/AuditLogs/AuditLogsPage'
import { PoliciesPage } from '@/pages/Policies/PoliciesPage'
import { IntegrationsPage } from '@/pages/Integrations/IntegrationsPage'
import { SettingsPage } from '@/pages/Settings/SettingsPage'
import { LoginPage } from '@/pages/Auth/LoginPage'

function ProtectedRoute({ children }: { children: React.ReactNode }) {
  const isAuthenticated = useAppStore((s) => s.isAuthenticated)
  if (!isAuthenticated) return <Navigate to="/login" replace />
  return <>{children}</>
}

export function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route
        element={
          <ProtectedRoute>
            <AppLayout />
          </ProtectedRoute>
        }
      >
        <Route path="/" element={<OverviewPage />} />
        <Route path="/overview" element={<OverviewPage />} />
        <Route path="/protection" element={<ProtectionPage />} />
        <Route path="/endpoints" element={<EndpointsPage />} />
        <Route path="/monitoring" element={<MonitoringPage />} />
        <Route path="/detection" element={<DetectionPage />} />
        <Route path="/incidents" element={<IncidentsPage />} />
        <Route path="/containment" element={<ContainmentPage />} />
        <Route path="/backups" element={<BackupsPage />} />
        <Route path="/recovery" element={<RecoveryPage />} />
        <Route path="/verification" element={<VerificationPage />} />
        <Route path="/readiness" element={<ReadinessPage />} />
        <Route path="/audit-logs" element={<AuditLogsPage />} />
        <Route path="/policies" element={<PoliciesPage />} />
        <Route path="/integrations" element={<IntegrationsPage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Route>
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}
