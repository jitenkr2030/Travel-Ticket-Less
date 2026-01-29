'use client'

import { Button } from '@/components/ui/button'
import { 
  Home, 
  Search, 
  Calendar, 
  Wallet, 
  User 
} from 'lucide-react'

interface BottomNavigationProps {
  activeTab: string
  onTabChange: (tab: string) => void
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    {
      id: 'home',
      label: 'Home',
      icon: Home
    },
    {
      id: 'explore',
      label: 'Explore',
      icon: Search
    },
    {
      id: 'bookings',
      label: 'Bookings',
      icon: Calendar
    },
    {
      id: 'wallet',
      label: 'Wallet',
      icon: Wallet
    },
    {
      id: 'profile',
      label: 'Profile',
      icon: User
    }
  ]

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t max-w-md mx-auto">
      <div className="flex justify-around items-center py-2">
        {tabs.map((tab) => {
          const Icon = tab.icon
          const isActive = activeTab === tab.id
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              className={`flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
                isActive 
                  ? 'text-primary' 
                  : 'text-muted-foreground hover:text-foreground'
              }`}
            >
              <Icon className="h-5 w-5" />
              <span className="text-xs">{tab.label}</span>
            </button>
          )
        })}
      </div>
    </div>
  )
}