import {
  MOCK_READINESS_REPORT,
  MOCK_RECOVERY_OPERATIONS,
  MOCK_VERIFICATION_FILES,
  MOCK_VERIFICATION_RUNS,
} from '@/mocks/data'
import type {
  ReadinessReport,
  RecoveryOperation,
  VerificationFileResult,
  VerificationRun,
} from '@/types'

export interface RecoveryService {
  getOperations(): Promise<RecoveryOperation[]>
  runDemoRestore(params: {
    endpoint: string
    snapshotId: string
    destinationPath: string
    fileCount: number
    expectedSizeBytes: number
  }): Promise<RecoveryOperation>
  getVerificationRuns(): Promise<VerificationRun[]>
  getVerificationFiles(): Promise<VerificationFileResult[]>
  getReadinessReport(): Promise<ReadinessReport>
}

class MockRecoveryService implements RecoveryService {
  private operations = [...MOCK_RECOVERY_OPERATIONS]

  async getOperations(): Promise<RecoveryOperation[]> {
    return this.operations
  }

  async runDemoRestore(params: {
    endpoint: string
    snapshotId: string
    destinationPath: string
    fileCount: number
    expectedSizeBytes: number
  }): Promise<RecoveryOperation> {
    const op: RecoveryOperation = {
      id: `REC-${Math.floor(402 + Math.random() * 500)}`,
      endpoint: params.endpoint,
      snapshotId: params.snapshotId,
      destinationPath: params.destinationPath,
      fileCount: params.fileCount,
      expectedSizeBytes: params.expectedSizeBytes,
      progressPercent: 100,
      duration: '1m 48s (Demo)',
      missingFiles: 0,
      verificationStatus: 'verified',
      timestamp: new Date().toISOString(),
      copyBackApproved: false,
    }
    this.operations = [op, ...this.operations]
    return op
  }

  async getVerificationRuns(): Promise<VerificationRun[]> {
    return MOCK_VERIFICATION_RUNS
  }

  async getVerificationFiles(): Promise<VerificationFileResult[]> {
    return MOCK_VERIFICATION_FILES
  }

  async getReadinessReport(): Promise<ReadinessReport> {
    return MOCK_READINESS_REPORT
  }
}

export const recoveryService: RecoveryService = new MockRecoveryService()
