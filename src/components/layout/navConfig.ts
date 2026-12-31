import {
  Activity,
  Archive,
  CheckCircle2,
  FileCheck2,
  FolderLock,
  Gauge,
  HardDriveDownload,
  LayoutDashboard,
  Monitor,
  Plug,
  ScrollText,
  Settings,
  ShieldAlert,
  ShieldBan,
  SlidersHorizontal,
} from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

export interface NavItem {
  label: string
  path: string
  icon: LucideIcon
  section: 'core' | 'resilience' | 'governance'
  badge?: string
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Overview', path: '/overview', icon: LayoutDashboard, section: 'core' },
  { label: 'Protection', path: '/protection', icon: FolderLock, section: 'core' },
  { label: 'Endpoints', path: '/endpoints', icon: Monitor, section: 'core' },
  { label: 'Monitoring', path: '/monitoring', icon: Activity, section: 'core' },
  { label: 'Detection', path: '/detection', icon: ShieldAlert, section: 'core' },
  { label: 'Incidents', path: '/incidents', icon: ShieldBan, section: 'core', badge: '1' },
  { label: 'Containment', path: '/containment', icon: CheckCircle2, section: 'core' },

  { label: 'Backups', path: '/backups', icon: Archive, section: 'resilience' },
  { label: 'Recovery Center', path: '/recovery', icon: HardDriveDownload, section: 'resilience' },
  { label: 'Verification', path: '/verification', icon: FileCheck2, section: 'resilience' },
  { label: 'Recovery Readiness', path: '/readiness', icon: Gauge, section: 'resilience' },

  { label: 'Audit Logs', path: '/audit-logs', icon: ScrollText, section: 'governance' },
  { label: 'Policies', path: '/policies', icon: SlidersHorizontal, section: 'governance' },
  { label: 'Integrations', path: '/integrations', icon: Plug, section: 'governance' },
  { label: 'Settings', path: '/settings', icon: Settings, section: 'governance' },
]

export const ROUTE_TITLES: Record<string, string> = Object.fromEntries(
  NAV_ITEMS.map((item) => [item.path, item.label]),
)
