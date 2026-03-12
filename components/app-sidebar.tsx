'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
} from '@/components/ui/sidebar'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: '📊' },
  { href: '/create', label: 'New Commitment', icon: '➕' },
  { href: '/pending', label: 'Pending Requests', icon: '⏳', badge: 3 },
  { href: '/active', label: 'Active Commitments', icon: '✓' },
  { href: '/history', label: 'History', icon: '📜' },
  { href: '/settlement', label: 'Settlement', icon: '✔️' },
]

export function AppSidebar() {
  const pathname = usePathname()

  return (
    <Sidebar className="border-r">
      <SidebarHeader className="border-b p-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-bold">
            SC
          </div>
          <div>
            <h1 className="font-bold text-lg">SocialCredit</h1>
            <p className="text-xs text-muted-foreground">Network</p>
          </div>
        </div>
      </SidebarHeader>

      <SidebarContent className="p-0">
        <nav className="space-y-1">
          {menuItems.map((item) => {
            const isActive = pathname === item.href || pathname.startsWith(item.href)
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center justify-between px-4 py-3 text-sm transition-colors ${
                  isActive
                    ? 'bg-accent text-accent-foreground border-l-2 border-blue-500'
                    : 'text-muted-foreground hover:bg-accent/50'
                }`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-lg">{item.icon}</span>
                  <span>{item.label}</span>
                </div>
                {item.badge ? (
                  <Badge variant="secondary" className="text-xs">
                    {item.badge}
                  </Badge>
                ) : null}
              </Link>
            )
          })}
        </nav>
      </SidebarContent>

      <SidebarFooter className="border-t p-4">
        <Button variant="outline" className="w-full justify-start text-sm">
          ⚙️ Settings
        </Button>
      </SidebarFooter>
    </Sidebar>
  )
}
