import { MOCK_MONITORING_COLLECTORS, MOCK_TELEMETRY_EVENTS } from '@/mocks/data'
import type { MonitoringCollector, TelemetryEvent } from '@/types'

export interface MonitoringService {
  getCollectors(): Promise<MonitoringCollector[]>
  getEvents(category?: TelemetryEvent['category'] | 'all'): Promise<TelemetryEvent[]>
}

class MockMonitoringService implements MonitoringService {
  async getCollectors(): Promise<MonitoringCollector[]> {
    return MOCK_MONITORING_COLLECTORS
  }

  async getEvents(category: TelemetryEvent['category'] | 'all' = 'all'): Promise<TelemetryEvent[]> {
    if (category === 'all') return MOCK_TELEMETRY_EVENTS
    return MOCK_TELEMETRY_EVENTS.filter((e) => e.category === category)
  }
}

export const monitoringService: MonitoringService = new MockMonitoringService()
