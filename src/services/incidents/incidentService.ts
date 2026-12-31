import { MOCK_INCIDENTS } from '@/mocks/data'
import type { Incident, IncidentStatus } from '@/types'

export interface IncidentService {
  getIncidents(): Promise<Incident[]>
  getIncidentById(id: string): Promise<Incident | undefined>
  updateStatus(id: string, status: IncidentStatus): Promise<Incident | undefined>
}

class MockIncidentService implements IncidentService {
  private incidents = [...MOCK_INCIDENTS]

  async getIncidents(): Promise<Incident[]> {
    return this.incidents
  }

  async getIncidentById(id: string): Promise<Incident | undefined> {
    return this.incidents.find((i) => i.id === id)
  }

  async updateStatus(id: string, status: IncidentStatus): Promise<Incident | undefined> {
    this.incidents = this.incidents.map((i) =>
      i.id === id
        ? {
            ...i,
            status,
            timeline: [
              ...i.timeline,
              {
                time: new Date().toISOString().slice(11, 19) + 'Z',
                action: `Status changed to ${status} (Demo UI action)`,
                actor: 'a.sharma@corp.local',
              },
            ],
          }
        : i,
    )
    return this.incidents.find((i) => i.id === id)
  }
}

export const incidentService: IncidentService = new MockIncidentService()
