import { MOCK_BACKUP_JOBS, MOCK_REPOSITORIES, MOCK_SNAPSHOTS } from '@/mocks/data'
import type { BackupJob, BackupRepository, BackupSnapshot } from '@/types'

export interface BackupService {
  getSnapshots(): Promise<BackupSnapshot[]>
  getRepositories(): Promise<BackupRepository[]>
  getJobs(): Promise<BackupJob[]>
  runBackup(host: string, source: string, repository: string): Promise<BackupJob>
  checkRepository(repoId: string): Promise<{ healthy: boolean; message: string }>
}

class MockBackupService implements BackupService {
  private snapshots = [...MOCK_SNAPSHOTS]
  private repositories = [...MOCK_REPOSITORIES]
  private jobs = [...MOCK_BACKUP_JOBS]

  async getSnapshots(): Promise<BackupSnapshot[]> {
    return this.snapshots
  }

  async getRepositories(): Promise<BackupRepository[]> {
    return this.repositories
  }

  async getJobs(): Promise<BackupJob[]> {
    return this.jobs
  }

  async runBackup(host: string, source: string, repository: string): Promise<BackupJob> {
    const newJob: BackupJob = {
      id: `JOB-${Math.floor(105 + Math.random() * 890)}`,
      name: `On-Demand Backup (${host})`,
      host,
      source,
      status: 'completed',
      progressPercent: 100,
      startedAt: new Date().toISOString(),
      duration: '1m 12s (Demo)',
    }
    this.jobs = [newJob, ...this.jobs]
    const newSnapshot: BackupSnapshot = {
      id: `snp-${Math.random().toString(16).slice(2, 10)}`,
      timestamp: new Date().toISOString(),
      sourceDirectory: source,
      host,
      fileCount: 1240,
      sizeBytes: 1850000000,
      status: 'verified',
      repository,
      tags: ['on-demand', 'demo'],
    }
    this.snapshots = [newSnapshot, ...this.snapshots]
    return newJob
  }

  async checkRepository(repoId: string): Promise<{ healthy: boolean; message: string }> {
    const repo = this.repositories.find((r) => r.id === repoId)
    return {
      healthy: true,
      message: `Demo integrity check passed for ${repo?.name ?? repoId} (0 pack errors).`,
    }
  }
}

export const backupService: BackupService = new MockBackupService()
