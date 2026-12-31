import { create } from 'zustand'
import {
  MOCK_CONTAINMENT_ACTIONS,
  MOCK_CONTAINMENT_POLICIES,
  MOCK_NOTIFICATIONS,
  MOCK_PROTECTED_FOLDERS,
} from '@/mocks/data'
import type {
  ContainmentActionItem,
  ContainmentPolicy,
  NotificationItem,
  ProtectedFolder,
  UserSession,
} from '@/types'

type Theme = 'light' | 'dark'

function getInitialTheme(): Theme {
  if (typeof window === 'undefined') return 'light'
  const stored = window.localStorage.getItem('ransomshield-theme')
  return stored === 'dark' ? 'dark' : 'light'
}

export function applyTheme(theme: Theme) {
  if (typeof document === 'undefined') return
  const root = document.documentElement
  if (theme === 'dark') {
    root.classList.add('dark')
  } else {
    root.classList.remove('dark')
  }
  window.localStorage.setItem('ransomshield-theme', theme)
}

interface AppState {
  theme: Theme
  toggleTheme: () => void
  setTheme: (theme: Theme) => void

  sidebarCollapsed: boolean
  toggleSidebar: () => void
  mobileSidebarOpen: boolean
  setMobileSidebarOpen: (open: boolean) => void

  globalSearch: string
  setGlobalSearch: (q: string) => void

  isAuthenticated: boolean
  user: UserSession
  login: (email: string) => void
  logout: () => void

  notifications: NotificationItem[]
  markNotificationRead: (id: string) => void
  markAllNotificationsRead: () => void

  protectedFolders: ProtectedFolder[]
  addProtectedFolder: (folder: Omit<ProtectedFolder, 'id'>) => void
  removeProtectedFolder: (id: string) => void
  updateFolderPolicy: (id: string, policyName: string, frequency: string) => void

  containmentPolicies: ContainmentPolicy[]
  toggleContainmentPolicy: (id: string) => void
  containmentActions: ContainmentActionItem[]
  resolveContainmentAction: (id: string, decision: 'approved' | 'rejected') => void
  requestContainment: (item: Omit<ContainmentActionItem, 'id' | 'requestedAt' | 'status'>) => void
}

const DEFAULT_USER: UserSession = {
  id: 'USR-01',
  name: 'Aarav Sharma',
  email: 'a.sharma@corp.local',
  role: 'Operator',
  avatarInitials: 'AS',
}

export const useAppStore = create<AppState>((set) => ({
  theme: getInitialTheme(),
  toggleTheme: () =>
    set((state) => {
      const next: Theme = state.theme === 'light' ? 'dark' : 'light'
      applyTheme(next)
      return { theme: next }
    }),
  setTheme: (theme) => {
    applyTheme(theme)
    set({ theme })
  },

  sidebarCollapsed: false,
  toggleSidebar: () => set((s) => ({ sidebarCollapsed: !s.sidebarCollapsed })),
  mobileSidebarOpen: false,
  setMobileSidebarOpen: (open) => set({ mobileSidebarOpen: open }),

  globalSearch: '',
  setGlobalSearch: (q) => set({ globalSearch: q }),

  isAuthenticated: true,
  user: DEFAULT_USER,
  login: (email) =>
    set({
      isAuthenticated: true,
      user: {
        ...DEFAULT_USER,
        email,
        name: email.split('@')[0].replace('.', ' '),
      },
    }),
  logout: () => set({ isAuthenticated: false }),

  notifications: MOCK_NOTIFICATIONS,
  markNotificationRead: (id) =>
    set((s) => ({
      notifications: s.notifications.map((n) => (n.id === id ? { ...n, read: true } : n)),
    })),
  markAllNotificationsRead: () =>
    set((s) => ({
      notifications: s.notifications.map((n) => ({ ...n, read: true })),
    })),

  protectedFolders: MOCK_PROTECTED_FOLDERS,
  addProtectedFolder: (folder) =>
    set((s) => ({
      protectedFolders: [
        { ...folder, id: `FLD-${Math.floor(10 + Math.random() * 89)}` },
        ...s.protectedFolders,
      ],
    })),
  removeProtectedFolder: (id) =>
    set((s) => ({
      protectedFolders: s.protectedFolders.filter((f) => f.id !== id),
    })),
  updateFolderPolicy: (id, policyName, frequency) =>
    set((s) => ({
      protectedFolders: s.protectedFolders.map((f) =>
        f.id === id
          ? {
              ...f,
              protected: true,
              protectionStatus: 'active',
              repositoryStatus: 'healthy',
              backupPolicyName: policyName,
              frequency,
              nextBackup: '2026-12-30T03:00:00Z',
            }
          : f,
      ),
    })),

  containmentPolicies: MOCK_CONTAINMENT_POLICIES,
  toggleContainmentPolicy: (id) =>
    set((s) => ({
      containmentPolicies: s.containmentPolicies.map((p) =>
        p.id === id ? { ...p, enabled: !p.enabled } : p,
      ),
    })),
  containmentActions: MOCK_CONTAINMENT_ACTIONS,
  resolveContainmentAction: (id, decision) =>
    set((s) => ({
      containmentActions: s.containmentActions.map((a) =>
        a.id === id
          ? { ...a, status: decision === 'approved' ? 'executed' : 'rejected' }
          : a,
      ),
    })),
  requestContainment: (item) =>
    set((s) => ({
      containmentActions: [
        {
          ...item,
          id: `ACT-${Math.floor(302 + Math.random() * 600)}`,
          requestedAt: new Date().toISOString(),
          status: 'pending_approval',
        },
        ...s.containmentActions,
      ],
    })),
}))
