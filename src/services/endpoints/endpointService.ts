import { MOCK_ENDPOINTS } from '@/mocks/data'
import type { Endpoint } from '@/types'

export interface EndpointService {
  getEndpoints(): Promise<Endpoint[]>
  getEndpointById(id: string): Promise<Endpoint | undefined>
}

class MockEndpointService implements EndpointService {
  async getEndpoints(): Promise<Endpoint[]> {
    return MOCK_ENDPOINTS
  }

  async getEndpointById(id: string): Promise<Endpoint | undefined> {
    return MOCK_ENDPOINTS.find((ep) => ep.id === id)
  }
}

export const endpointService: EndpointService = new MockEndpointService()
