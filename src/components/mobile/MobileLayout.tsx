'use client'

import { useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'
import { 
  Home, 
  Search, 
  Calendar, 
  QrCode, 
  User,
  Menu,
  X,
  Plane,
  MapPin,
  Wallet
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { useAuth } from '@/contexts/AuthContext'

interface MobileLayoutProps {
  children: React.ReactNode
  title?: string
  showBackButton?: boolean
  rightAction?: React.ReactNode
}

const mobileNavItems = [
  {
    href: '/',
    label: 'Home',
    icon: Home,
    active: (pathname: string) => pathname === '/'
  },
  {
    href: '/destinations',
    label: 'Explore',
    icon: Search,
    active: (pathname: string) => pathname.startsWith('/destinations')
  },
  {
    href: '/trip-planner',
    label: 'Plan',
    icon: Calendar,
    active: (pathname: string) => pathname.startsWith('/trip-planner')
  },
  {
    href: '/wallet',
    label: 'Wallet',
    icon: Wallet,
    active: (pathname: string) => pathname.startsWith('/wallet')
  },
  {
    href: '/profile',
    label: 'Profile',
    icon: User,
    active: (pathname: string) => pathname.startsWith('/profile')
  }
]

export function MobileLayout({ children, title, showBackButton, rightAction }: MobileLayoutProps) {
  const [sidebarOpen, setSidebarOpen] = useState(false)
  const pathname = usePathname()
  const { user } = useAuth()

  const isMobileView = typeof window !== 'undefined' && window.innerWidth < 768

  if (!isMobileView) {
    return <>{children}</>
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      {/* Mobile Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="flex h-14 items-center px-4">
          {showBackButton && (
            <Button variant="ghost" size="sm" className="mr-2">
              <X className="h-4 w-4" />
            </Button>
          )}
          
          <div className="flex items-center gap-2 flex-1">
            <Plane className="h-6 w-6 text-primary" />
            {title && (
              <h1 className="text-lg font-semibold truncate">{title}</h1>
            )}
          </div>

          <div className="flex items-center gap-2">
            {rightAction}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(!sidebarOpen)}
            >
              <Menu className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-16">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 z-50 bg-background border-t">
        <div className="grid grid-cols-5 h-16">
          {mobileNavItems.map((item) => {
            const Icon = item.icon
            const isActive = item.active(pathname)
            
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex flex-col items-center justify-center space-y-1 text-xs transition-colors",
                  isActive 
                    ? "text-primary" 
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                <Icon className="h-5 w-5" />
                <span className="text-xs">{item.label}</span>
              </Link>
            )
          })}
        </div>
      </nav>

      {/* Sidebar Overlay */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 z-50 bg-black/50" 
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <div className={cn(
        "fixed top-0 right-0 z-50 h-full w-64 bg-background border-l transform transition-transform duration-200 ease-in-out",
        sidebarOpen ? "translate-x-0" : "translate-x-full"
      )}>
        <div className="flex flex-col h-full">
          <div className="flex items-center justify-between p-4 border-b">
            <div className="flex items-center gap-2">
              <Plane className="h-6 w-6 text-primary" />
              <span className="font-bold">TravelTicketLess</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setSidebarOpen(false)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>

          <div className="flex-1 overflow-y-auto p-4">
            {user ? (
              <div className="space-y-4">
                <div className="p-3 bg-muted rounded-lg">
                  <p className="font-medium">{user.name}</p>
                  <p className="text-sm text-muted-foreground">{user.email}</p>
                  <Badge variant="secondary" className="mt-2">
                    {user.membershipLevel}
                  </Badge>
                </div>
                
                <nav className="space-y-2">
                  {mobileNavItems.map((item) => {
                    const Icon = item.icon
                    const isActive = item.active(pathname)
                    
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setSidebarOpen(false)}
                        className={cn(
                          "flex items-center gap-3 p-3 rounded-lg transition-colors",
                          isActive 
                            ? "bg-primary text-primary-foreground" 
                            : "hover:bg-muted"
                        )}
                      >
                        <Icon className="h-5 w-5" />
                        <span>{item.label}</span>
                      </Link>
                    )
                  })}
                </nav>
              </div>
            ) : (
              <div className="space-y-4">
                <p className="text-sm text-muted-foreground">
                  Sign in to access your account
                </p>
                <Link href="/auth/login" onClick={() => setSidebarOpen(false)}>
                  <Button className="w-full">Sign In</Button>
                </Link>
              </div>
            )}
          </div>

          <div className="p-4 border-t">
            <Link href="/partner/login" onClick={() => setSidebarOpen(false)}>
              <Button variant="outline" className="w-full">
                Partner Portal
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}