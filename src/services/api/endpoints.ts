/**
 * Central API endpoint mappings for future FastAPI backend integration.
 * UI components must never hardcode fetch URLs; they consume typed services.
 */
export const API_ENDPOINTS = {
  dashboardOverview: '/api/dashboard/overview',
  endpoints: '/api/endpoints',
  monitoringEvents: '/api/monitoring/events',
  detectionRules: '/api/detection/rules',
  incidents: '/api/incidents',
  backupsSnapshots: '/api/backups/snapshots',
  backupsRun: '/api/backups/run',
  recoveryRestore: '/api/recovery/restore',
  recoveryReadiness: '/api/recovery/readiness',
  auditLogs: '/api/audit-logs',
} as const

export interface LiveStreamMessage<T = unknown> {
  channel: 'security_events' | 'incidents' | 'backup_progress' | 'recovery_progress' | 'endpoint_health'
  timestamp: string
  payload: T
}

export interface LiveEventStreamService {
  connect: () => void
  disconnect: () => void
  subscribe: <T>(
    channel: LiveStreamMessage['channel'],
    handler: (message: LiveStreamMessage<T>) => void,
  ) => () => void
  getConnectionState: () => 'connected' | 'disconnected' | 'demo_mock'
}
