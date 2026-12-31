import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import {
  Bell,
  CheckCheck,
  ChevronRight,
  Menu,
  Moon,
  Search,
  Sun,
} from 'lucide-react'
import { useAppStore } from '@/stores/appStore'
import { ROUTE_TITLES } from './navConfig'
import { Input } from '@/components/ui/input'
import { Button } from '@/components/ui/button'
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu'
import { SeverityBadge } from '@/components/shared/StatusBadge'
import type { Severity } from '@/types'
import { formatRelativeTime } from '@/lib/utils'

export function TopNav() {
  const location = useLocation()
  const navigate = useNavigate()
  const {
    theme,
    toggleTheme,
    setMobileSidebarOpen,
    globalSearch,
    setGlobalSearch,
    notifications,
    markNotificationRead,
    markAllNotificationsRead,
  } = useAppStore()

  const [notifSeverityFilter, setNotifSeverityFilter] = useState<Severity | 'all'>('all')

  const currentTitle = ROUTE_TITLES[location.pathname]
  const unreadCount = notifications.filter((n) => !n.read).length
  const filteredNotifications =
    notifSeverityFilter === 'all'
      ? notifications
      : notifications.filter((n) => n.severity === notifSeverityFilter)

  return (
    <header className="sticky top-0 z-30 flex h-14 items-center justify-between gap-3 border-b bg-card/95 backdrop-blur-xs px-4 lg:px-6">
      {/* Left: Mobile menu + Breadcrumb */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={() => setMobileSidebarOpen(true)}
          className="rounded-md p-1.5 text-muted-foreground hover:bg-secondary lg:hidden cursor-pointer"
          aria-label="Open navigation"
        >
          <Menu className="h-5 w-5" />
        </button>

        <nav className="flex items-center gap-1.5 text-xs text-muted-foreground truncate">
          <Link
            to="/"
            className={
              currentTitle
                ? 'hover:text-foreground transition-colors hidden sm:inline'
                : 'font-medium text-foreground truncate'
            }
          >
            RansomShield
          </Link>
          {currentTitle && (
            <>
              <ChevronRight className="h-3.5 w-3.5 hidden sm:inline shrink-0" />
              <span className="font-medium text-foreground truncate">{currentTitle}</span>
            </>
          )}
        </nav>
      </div>

      {/* Center/Right: Global Search */}
      <div className="hidden md:flex flex-1 max-w-sm">
        <div className="relative w-full">
          <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-muted-foreground" />
          <Input
            value={globalSearch}
            onChange={(e) => setGlobalSearch(e.target.value)}
            placeholder="Search endpoints, incidents, snapshots..."
            className="h-8 pl-8 text-xs bg-secondary/50 border-transparent focus:border-input focus:bg-card"
          />
        </div>
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2">
        {/* System Health Indicator */}
        <Link
          to="/monitoring"
          className="hidden sm:inline-flex items-center gap-1.5 rounded-full border bg-secondary/50 px-2.5 py-1 text-[11px] font-medium text-foreground hover:bg-secondary transition-colors"
          title="System health status"
        >
          <span className="h-2 w-2 rounded-full bg-emerald-500" />
          <span>System: Operational</span>
        </Link>

        {/* Notification Center */}
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" size="icon" className="relative h-8 w-8" aria-label="Notifications">
              <Bell className="h-4 w-4" />
              {unreadCount > 0 && (
                <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-600 text-[9px] font-bold text-white">
                  {unreadCount}
                </span>
              )}
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end" className="w-80 sm:w-96 p-0">
            <div className="flex items-center justify-between border-b px-3 py-2.5">
              <span className="text-xs font-semibold">Notifications ({unreadCount} unread)</span>
              <button
                onClick={markAllNotificationsRead}
                className="inline-flex items-center gap-1 text-[11px] text-primary hover:underline cursor-pointer"
              >
                <CheckCheck className="h-3 w-3" />
                Mark all read
              </button>
            </div>
            <div className="flex gap-1 border-b px-3 py-1.5 bg-secondary/30">
              {(['all', 'critical', 'high', 'medium'] as const).map((sev) => (
                <button
                  key={sev}
                  onClick={() => setNotifSeverityFilter(sev)}
                  className={`rounded px-2 py-0.5 text-[10px] font-medium capitalize cursor-pointer ${
                    notifSeverityFilter === sev
                      ? 'bg-primary text-primary-foreground'
                      : 'text-muted-foreground hover:bg-secondary'
                  }`}
                >
                  {sev}
                </button>
              ))}
            </div>
            <div className="max-h-80 overflow-y-auto divide-y">
              {filteredNotifications.length === 0 ? (
                <div className="p-6 text-center text-xs text-muted-foreground">
                  No notifications for this filter.
                </div>
              ) : (
                filteredNotifications.map((n) => (
                  <div
                    key={n.id}
                    className={`p-3 space-y-1 transition-colors ${
                      !n.read ? 'bg-accent/30' : ''
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <SeverityBadge severity={n.severity} />
                      <span className="text-[10px] text-muted-foreground">
                        {formatRelativeTime(n.timestamp)}
                      </span>
                    </div>
                    <div className="text-xs font-medium text-foreground">{n.title}</div>
                    <p className="text-[11px] text-muted-foreground leading-relaxed">{n.message}</p>
                    <div className="flex items-center gap-3 pt-1">
                      {!n.read && (
                        <button
                          onClick={() => markNotificationRead(n.id)}
                          className="text-[11px] text-primary hover:underline cursor-pointer"
                        >
                          Mark as read
                        </button>
                      )}
                      {n.incidentId && (
                        <button
                          onClick={() => {
                            markNotificationRead(n.id)
                            navigate(`/incidents?id=${n.incidentId}`)
                          }}
                          className="text-[11px] font-medium text-primary hover:underline cursor-pointer"
                        >
                          Open incident
                        </button>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>
          </DropdownMenuContent>
        </DropdownMenu>

        {/* Theme Switcher */}
        <Button
          variant="ghost"
          size="icon"
          onClick={toggleTheme}
          className="h-8 w-8"
          aria-label="Toggle theme"
          title={theme === 'light' ? 'Switch to dark mode' : 'Switch to light mode'}
        >
          {theme === 'light' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
        </Button>
      </div>
    </header>
  )
}
