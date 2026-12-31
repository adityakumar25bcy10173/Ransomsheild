import type { LiveEventStreamService, LiveStreamMessage } from './endpoints'

class MockLiveEventStreamService implements LiveEventStreamService {
  private listeners = new Map<
    LiveStreamMessage['channel'],
    Set<(msg: LiveStreamMessage<unknown>) => void>
  >()

  connect(): void {
    // Future WebSocket connection to FastAPI /ws/events
  }

  disconnect(): void {
    this.listeners.clear()
  }

  subscribe<T>(
    channel: LiveStreamMessage['channel'],
    handler: (message: LiveStreamMessage<T>) => void,
  ): () => void {
    const set = this.listeners.get(channel) ?? new Set()
    const wrapped = handler as (msg: LiveStreamMessage<unknown>) => void
    set.add(wrapped)
    this.listeners.set(channel, set)
    return () => {
      set.delete(wrapped)
    }
  }

  getConnectionState(): 'connected' | 'disconnected' | 'demo_mock' {
    return 'demo_mock'
  }
}

export const liveEventStream: LiveEventStreamService = new MockLiveEventStreamService()
