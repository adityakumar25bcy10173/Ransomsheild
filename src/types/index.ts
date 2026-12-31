export type Severity = 'critical' | 'high' | 'medium' | 'low'
export type HealthStatus = 'healthy' | 'degraded' | 'offline' | 'not_configured'
export type ProtectionStatus = 'protected' | 'at_risk' | 'unprotected' | 'contained'
export type IncidentStatus = 'active' | 'investigating' | 'acknowledged' | 'resolved' | 'escalated'
export type ContainmentLevel = 'observe' | 'notify' | 'request_approval' | 'contain'

export interface OverviewMetrics {
  totalEndpoints: number
  protectedEndpoints: number
  atRiskEndpoints: number
  activeIncidents: number
  backupSuccessRate: number
  recoveryReadinessScore: number
  isDemoData: true
}

export interface ActivityDataPoint {
  label: string
  normalEvents: number
  suspiciousEvents: number
}

export interface RiskDistributionItem {
  level: Severity
  count: number
  color: string
}

export interface SystemComponentHealth {
  id: string
  name: string
  status: HealthStatus
  detail: string
  lastChecked: string
}

export interface SecurityEvent {
  id: string
  timestamp: string
  eventType: string
  endpoint: string
  process: string
  severity: Severity
  status: 'detected' | 'reviewed' | 'mitigated' | 'suppressed'
}

export interface ProtectedFolder {
  id: string
  path: string
  endpoint: string
  protected: boolean
  backupPolicyName: string
  fileCount: number
  sizeBytes: number
  lastBackup: string
  nextBackup: string
  frequency: string
  repositoryStatus: HealthStatus
  protectionStatus: 'active' | 'paused' | 'unprotected'
}

export interface Endpoint {
  id: string
  name: string
  hostname: string
  os: string
  ipAddress: string
  assignedUser: string
  protectionStatus: ProtectionStatus
  riskLevel: Severity
  lastSeen: string
  lastBackup: string
  agentHealth: HealthStatus
  hardware: {
    cpu: string
    ram: string
    disk: string
    agentVersion: string
  }
  runningProcessesSummary: {
    total: number
    suspicious: number
    topProcesses: { name: string; pid: number; cpuPercent: number; memoryMb: number }[]
  }
  monitoringHealth: {
    sysmon: HealthStatus
    etw: HealthStatus
    filesystem: HealthStatus
  }
  backupSummary: {
    repository: string
    protectedFoldersCount: number
    lastSnapshotId: string
  }
  recentEvents: SecurityEvent[]
  riskHistory: { date: string; score: number }[]
}

export interface MonitoringCollector {
  id: string
  name: 'Sysmon' | 'ETW' | 'Filesystem Monitoring' | 'Process Monitoring' | 'Windows Event Logs' | 'Telemetry Pipeline'
  status: HealthStatus
  ingestionRateEps: number
  eventsCollected: number
  droppedEvents: number
  queueLagMs: number
  lastEventReceived: string
  description: string
}

export interface TelemetryEvent {
  id: string
  timestamp: string
  category: 'process' | 'file' | 'network' | 'system'
  process: string
  pid: number
  parentPid: number
  filePath: string
  endpoint: string
  details: string
}

export type DetectionMethodType =
  | 'Behaviour-based'
  | 'File Frequency'
  | 'Rename Burst'
  | 'Process Behaviour'
  | 'Canary File'
  | 'YARA'
  | 'Sigma'
  | 'ML Anomaly'

export interface DetectionRule {
  id: string
  name: string
  type: DetectionMethodType
  description: string
  severity: Severity
  status: 'enabled' | 'disabled' | 'planned' | 'not_configured'
  lastTriggered: string | null
  mitreAttack: string[]
  evidence: {
    summary: string
    triggeredSignals: string[]
    relatedProcess: string
    affectedFiles: string[]
    confidenceExplanation: string
  }
}

export interface DetectionMetrics {
  totalEventsAnalyzed: number
  suspiciousEvents: number
  rulesTriggered: number
  falsePositiveReviewCount: number
  detectionLatencyMs: number
}

export interface Incident {
  id: string
  title: string
  endpoint: string
  detectionTime: string
  severity: Severity
  riskScore: number
  process: string
  pid: number
  parentPid: number
  status: IncidentStatus
  summary: string
  riskExplanation: string
  affectedFilePaths: string[]
  detectionSignals: string[]
  timeline: { time: string; action: string; actor: string }[]
  relatedAlerts: string[]
  mitreTechniques: { id: string; name: string; tactic: string }[]
  evidenceCollected: string[]
  recommendedActions: string[]
}

export interface ContainmentPolicy {
  id: string
  name: string
  level: ContainmentLevel
  triggerCondition: string
  requiresApproval: boolean
  enabled: boolean
  description: string
}

export interface ContainmentActionItem {
  id: string
  incidentId: string
  endpoint: string
  process: string
  level: ContainmentLevel
  actionRequested: string
  requestedBy: string
  requestedAt: string
  status: 'pending_approval' | 'approved' | 'executed' | 'rejected'
  reason: string
}

export interface BackupSnapshot {
  id: string
  timestamp: string
  sourceDirectory: string
  host: string
  fileCount: number
  sizeBytes: number
  status: 'verified' | 'completed' | 'warning' | 'failed'
  repository: string
  tags: string[]
}

export interface BackupRepository {
  id: string
  name: string
  location: string
  health: HealthStatus
  lastIntegrityCheck: string
  encryptionStatus: 'AES-256-GCM (Restic)' | 'Not Configured'
  retentionPolicy: string
  usedBytes: number
  totalBytes: number
}

export interface BackupJob {
  id: string
  name: string
  host: string
  source: string
  status: 'running' | 'scheduled' | 'completed' | 'failed'
  progressPercent: number
  startedAt: string
  duration: string
}

export interface RecoveryOperation {
  id: string
  endpoint: string
  snapshotId: string
  destinationPath: string
  fileCount: number
  expectedSizeBytes: number
  progressPercent: number
  duration: string
  missingFiles: number
  verificationStatus: 'verified' | 'warning' | 'failed' | 'pending'
  timestamp: string
  copyBackApproved: boolean
}

export interface VerificationFileResult {
  id: string
  filePath: string
  expectedSha256: string
  restoredSha256: string
  blake3Match: boolean
  result: 'verified' | 'modified' | 'missing' | 'failed'
}

export interface VerificationRun {
  id: string
  timestamp: string
  snapshotId: string
  targetPath: string
  algorithm: 'SHA-256 + BLAKE3' | 'SHA-256'
  verifiedCount: number
  failedCount: number
  missingCount: number
  modifiedCount: number
  manifestStatus: 'valid' | 'mismatch'
}

export interface ReadinessFactor {
  id: string
  name: string
  score: number
  maxScore: number
  status: 'healthy' | 'warning' | 'critical'
  evidence: string
  gap: string | null
  recommendation: string
}

export interface ReadinessReport {
  overallScore: number
  isDemoData: true
  lastEvaluated: string
  measuredRtoMinutes: number
  measuredRpoMinutes: number
  usableBackupId: string
  factors: ReadinessFactor[]
  protectedSummary: string[]
  unprotectedSummary: string[]
  missingEvidence: string[]
  trendHistory: { date: string; score: number }[]
}

export interface AuditLogEntry {
  id: string
  timestamp: string
  user: string
  role: string
  action:
    | 'Backup created'
    | 'Snapshot restored'
    | 'Incident acknowledged'
    | 'Policy updated'
    | 'Recovery approved'
    | 'User login'
    | 'Permission changed'
    | 'Containment requested'
  resource: string
  endpoint: string
  result: 'success' | 'denied' | 'warning'
  source: string
}

export interface NotificationItem {
  id: string
  title: string
  message: string
  severity: Severity
  category: 'security' | 'backup' | 'endpoint' | 'repository' | 'recovery' | 'policy'
  timestamp: string
  read: boolean
  incidentId?: string
}

export interface UserSession {
  id: string
  name: string
  email: string
  role: 'Operator' | 'SOC Analyst' | 'Backup Operator'
  avatarInitials: string
}
