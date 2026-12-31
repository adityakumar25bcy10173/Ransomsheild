import { MOCK_DETECTION_METRICS, MOCK_DETECTION_RULES } from '@/mocks/data'
import type { DetectionMetrics, DetectionRule } from '@/types'

export interface DetectionService {
  getMetrics(): Promise<DetectionMetrics>
  getRules(): Promise<DetectionRule[]>
  toggleRule(ruleId: string, enabled: boolean): Promise<DetectionRule | undefined>
}

class MockDetectionService implements DetectionService {
  private rules = [...MOCK_DETECTION_RULES]

  async getMetrics(): Promise<DetectionMetrics> {
    return MOCK_DETECTION_METRICS
  }

  async getRules(): Promise<DetectionRule[]> {
    return this.rules
  }

  async toggleRule(ruleId: string, enabled: boolean): Promise<DetectionRule | undefined> {
    this.rules = this.rules.map((r) =>
      r.id === ruleId && r.status !== 'not_configured' && r.status !== 'planned'
        ? { ...r, status: enabled ? 'enabled' : 'disabled' }
        : r,
    )
    return this.rules.find((r) => r.id === ruleId)
  }
}

export const detectionService: DetectionService = new MockDetectionService()
