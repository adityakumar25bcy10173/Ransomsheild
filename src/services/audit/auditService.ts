import { MOCK_AUDIT_LOGS } from '@/mocks/data'
import type { AuditLogEntry } from '@/types'

export interface AuditService {
  getLogs(): Promise<AuditLogEntry[]>
}

class MockAuditService implements AuditService {
  async getLogs(): Promise<AuditLogEntry[]> {
    return MOCK_AUDIT_LOGS
  }
}

export const auditService: AuditService = new MockAuditService()
