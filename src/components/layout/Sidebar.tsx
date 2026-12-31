import { Link, NavLink } from 'react-router-dom'
import { ChevronLeft, ChevronRight, Shield, X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useAppStore } from '@/stores/appStore'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import { NAV_ITEMS, type NavItem } from './navConfig'

const SECTIONS: { key: NavItem['section']; label: string }[] = [
  { key: 'core', label: 'Security Operations' },
  { key: 'resilience', label: 'Backup & Recovery' },
  { key: 'governance', label: 'Governance & System' },
]

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar, mobileSidebarOpen, setMobileSidebarOpen } =
    useAppStore()

  const renderNavLink = (item: NavItem) => {
    const Icon = item.icon
    const link = (
      <NavLink
        key={item.path}
        to={item.path}
        onClick={() => setMobileSidebarOpen(false)}
        className={({ isActive }) =>
          cn(
            'group flex items-center gap-2.5 rounded-md px-2.5 py-2 text-[13px] font-medium transition-colors',
            isActive
              ? 'bg-primary/10 text-primary dark:bg-primary/15'
              : 'text-muted-foreground hover:bg-secondary hover:text-foreground',
            sidebarCollapsed && 'justify-center px-2',
          )
        }
      >
        <Icon className="h-4 w-4 shrink-0" />
        {!sidebarCollapsed && (
          <>
            <span className="truncate flex-1">{item.label}</span>
            {item.badge && (
              <span className="rounded-full bg-red-500/15 px-1.5 py-0.5 text-[10px] font-semibold text-red-600 dark:text-red-400">
                {item.badge}
              </span>
            )}
          </>
        )}
      </NavLink>
    )

    if (sidebarCollapsed) {
      return (
        <Tooltip key={item.path} delayDuration={150}>
          <TooltipTrigger asChild>{link}</TooltipTrigger>
          <TooltipContent side="right">{item.label}</TooltipContent>
        </Tooltip>
      )
    }

    return link
  }

  return (
    <>
      {mobileSidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden"
          onClick={() => setMobileSidebarOpen(false)}
        />
      )}

      <aside
        className={cn(
          'fixed inset-y-0 left-0 z-50 flex flex-col border-r bg-card transition-all duration-200 lg:static',
          sidebarCollapsed ? 'w-[64px]' : 'w-[240px]',
          mobileSidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0',
        )}
      >
        {/* Brand Header */}
        <div
          className={cn(
            'flex h-14 items-center border-b px-3',
            sidebarCollapsed ? 'justify-center' : 'justify-between',
          )}
        >
          <Link
            to="/"
            onClick={() => setMobileSidebarOpen(false)}
            className="flex items-center gap-2.5 overflow-hidden hover:opacity-90 transition-opacity"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-primary text-primary-foreground shadow-xs">
              <Shield className="h-4 w-4" />
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0">
                <div className="text-sm font-semibold tracking-tight text-foreground leading-none">
                  RansomShield
                </div>
                <div className="text-[10px] text-muted-foreground mt-0.5 truncate">
                  Local-First Resilience
                </div>
              </div>
            )}
          </Link>

          <button
            onClick={() => setMobileSidebarOpen(false)}
            className="rounded-md p-1 text-muted-foreground hover:bg-secondary lg:hidden cursor-pointer"
            aria-label="Close sidebar"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Navigation Sections */}
        <nav className="flex-1 overflow-y-auto px-2.5 py-3 space-y-4">
          {SECTIONS.map((sec) => (
            <div key={sec.key} className="space-y-0.5">
              {!sidebarCollapsed && (
                <div className="px-2.5 pb-1 text-[10px] font-semibold uppercase tracking-wider text-muted-foreground/80">
                  {sec.label}
                </div>
              )}
              {NAV_ITEMS.filter((i) => i.section === sec.key).map(renderNavLink)}
            </div>
          ))}
        </nav>

        {/* Collapse Toggle */}
        <div className="hidden border-t p-2 lg:flex justify-end">
          <button
            onClick={toggleSidebar}
            className={cn(
              'flex items-center gap-2 rounded-md px-2.5 py-1.5 text-xs text-muted-foreground hover:bg-secondary hover:text-foreground transition-colors cursor-pointer',
              sidebarCollapsed && 'w-full justify-center px-0',
            )}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            {sidebarCollapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <>
                <ChevronLeft className="h-4 w-4" />
                <span>Collapse</span>
              </>
            )}
          </button>
        </div>
      </aside>
    </>
  )
}
