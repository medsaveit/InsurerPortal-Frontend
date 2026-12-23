import { useState } from 'react'
import { NavLink, Outlet, useLocation, useNavigate } from 'react-router'
import medsaveLogo from '@/core/assets/medsave-logo.png'
import { useAuth } from '@/core/auth'
import { Icon, NotificationBell } from '@/core/components/ui'
import { useIsMobile } from '@/core/hooks'
import { logout as logoutApi } from '@/core/services/auth'
import { menu, type MenuGroup, type MenuLeaf } from './menu'
import styles from './MainLayout.module.css'

type Crumbs = { group?: string; page?: string }

function findCrumbs(pathname: string): Crumbs {
  for (const section of menu) {
    for (const item of section.items) {
      if (item.kind === 'link' && item.path === pathname) return { page: item.label }
      if (item.kind === 'group') {
        const child = item.children.find((c) => c.path === pathname)
        if (child) return { group: item.label, page: child.label }
      }
    }
  }
  return {}
}

function groupHasActive(group: MenuGroup, pathname: string) {
  return group.children.some((c) => c.path === pathname)
}

function ChildLink({ leaf, onNavigate }: { leaf: MenuLeaf; onNavigate: () => void }) {
  return (
    <NavLink
      to={leaf.path}
      className={({ isActive }) => `${styles.child} ${isActive ? styles.childActive : ''}`}
      onClick={onNavigate}
    >
      {leaf.label}
    </NavLink>
  )
}

export function MainLayout() {
  const { user, logout: clearSession } = useAuth()
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const isMobile = useIsMobile(960)
  const [sidebarOpen, setSidebarOpen] = useState(() => !isMobile)
  const [manualOpen, setManualOpen] = useState<Record<string, boolean>>({})
  const crumbs = findCrumbs(pathname)
  const initial = (user?.displayName ?? '?').charAt(0)

  // Mock notifications for beautiful UI showcase
  const mockNotifications = [
    {
      id: '1',
      title: 'Pre-Auth Approved',
      message: 'PRE-2024-001 approved successfully',
      timestamp: new Date(Date.now() - 5 * 60000),
      read: false,
      type: 'success' as const,
    },
    {
      id: '2',
      title: 'Claim Settled',
      message: 'CLM-2024-5234 · Amount: ₹45,000',
      timestamp: new Date(Date.now() - 2 * 60 * 60000),
      read: false,
      type: 'info' as const,
    },
    {
      id: '3',
      title: 'Document Needed',
      message: 'Upload discharge summary for CLM-2024-5212',
      timestamp: new Date(Date.now() - 24 * 60 * 60000),
      read: true,
      type: 'warning' as const,
    },
    {
      id: '4',
      title: 'Claim Rejected',
      message: 'CLM-2024-5100 · Policy expired',
      timestamp: new Date(Date.now() - 3 * 24 * 60 * 60000),
      read: true,
      type: 'error' as const,
    },
    {
      id: '5',
      title: 'Password Updated',
      message: 'Your password changed successfully',
      timestamp: new Date(Date.now() - 7 * 24 * 60 * 60000),
      read: true,
      type: 'success' as const,
    },
  ]

  const isGroupOpen = (group: MenuGroup) => manualOpen[group.label] ?? true
  const toggleGroup = (group: MenuGroup) =>
    setManualOpen((prev) => ({ ...prev, [group.label]: !isGroupOpen(group) }))
  const closeOnMobile = () => {
    if (isMobile) setSidebarOpen(false)
  }

  async function handleLogout() {
    try {
      await logoutApi()
    } finally {
      clearSession()
      navigate('/login', { replace: true })
    }
  }

  return (
    <div className={`${styles.shell} ${sidebarOpen ? '' : styles.shellClosed}`}>
      <aside className={`${styles.sidebar} ${sidebarOpen ? styles.open : ''}`}>
        <div className={styles.brand}>
          <span className={styles.brandLogo}>
            <img src={medsaveLogo} alt="MedSave India" />
          </span>
        </div>

        <nav className={styles.nav} aria-label="Main navigation">
          {menu.map((section) => (
            <div key={section.title} className={styles.section}>
              {section.title && <span className={styles.sectionTitle}>{section.title}</span>}
              {section.items.map((item) => {
                if (item.kind === 'link') {
                  return (
                    <NavLink
                      key={item.path}
                      to={item.path}
                      className={({ isActive }) => `${styles.link} ${isActive ? styles.active : ''}`}
                      onClick={closeOnMobile}
                    >
                      <Icon name={item.icon} size={17} />
                      <span>{item.label}</span>
                    </NavLink>
                  )
                }

                const open = isGroupOpen(item)
                const active = groupHasActive(item, pathname)
                return (
                  <div key={item.label} className={styles.group}>
                    <button
                      type="button"
                      className={`${styles.groupHead} ${active ? styles.groupActive : ''}`}
                      onClick={() => toggleGroup(item)}
                      aria-expanded={open}
                    >
                      <Icon name={item.icon} size={17} />
                      <span>{item.label}</span>
                      <Icon name={open ? 'up' : 'down'} size={16} />
                    </button>
                    {open && (
                      <div className={styles.children}>
                        {item.children.map((child) => (
                          <ChildLink key={child.path} leaf={child} onNavigate={closeOnMobile} />
                        ))}
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          ))}
        </nav>

        <div className={styles.userCard}>
          <div className={styles.userText}>
            <span>MedSave TPA © 2026</span>
          </div>
          <button type="button" className={styles.logout} onClick={handleLogout} aria-label="Sign out" title="Sign out">
            <Icon name="logout" size={18} />
          </button>
        </div>
      </aside>

      {sidebarOpen && <div className={styles.backdrop} onClick={() => setSidebarOpen(false)} />}

      <div className={styles.main}>
        <header className={styles.header}>
          <button type="button" className={styles.menuButton} onClick={() => setSidebarOpen((v) => !v)} aria-label={sidebarOpen ? 'Hide sidebar' : 'Show sidebar'}>
            <Icon name="menu" />
          </button>

          <nav className={styles.crumbs} aria-label="Breadcrumb">
            {crumbs.group && (
              <>
                <span className={styles.crumbMuted}>{crumbs.group}</span>
                <span className={styles.sep}>/</span>
              </>
            )}
            <strong>{crumbs.page ?? 'Portal'}</strong>
          </nav>

          <div className={styles.actions}>

            <NotificationBell
              notifications={mockNotifications}
              onNotificationClick={(id) => console.log('Clicked:', id)}
              onMarkAsRead={(id) => console.log('Marked as read:', id)}
              onClearAll={() => console.log('Clear all clicked')}
            />

            <span className={styles.divider} />

            <button type="button" className={styles.userTrigger} aria-label="Account menu">
              <span className={styles.avatarRing}>{initial}</span>
              <div className={styles.identityText}>
                <strong>{user?.displayName}</strong>
                <span>MedSave</span>
              </div>
            </button>
          </div>
        </header>

        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  )
}
