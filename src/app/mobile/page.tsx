'use client'

import { useState } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { MobileLayout } from '@/components/mobile/MobileLayout'
import { 
  Search, 
  MapPin, 
  Calendar, 
  Users, 
  QrCode,
  TrendingUp,
  Star,
  Plane,
  Hotel,
  Camera,
  Car,
  Sparkles,
  ArrowRight,
  Plus
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

interface QuickAction {
  title: string
  description: string
  icon: React.ElementType
  href: string
  color: string
}

interface FeaturedDestination {
  id: string
  name: string
  type: string
  price: string
  rating: number
  image?: string
}

export default function MobileHomePage() {
  const [searchQuery, setSearchQuery] = useState('')
  const { user } = useAuth()

  const quickActions: QuickAction[] = [
    {
      title: 'Explore',
      description: 'Find destinations',
      icon: Search,
      href: '/destinations',
      color: 'bg-blue-500'
    },
    {
      title: 'Plan Trip',
      description: 'AI trip planner',
      icon: Sparkles,
      href: '/trip-planner',
      color: 'bg-purple-500'
    },
    {
      title: 'My Wallet',
      description: 'QR codes & passes',
      icon: QrCode,
      href: '/wallet',
      color: 'bg-green-500'
    },
    {
      title: 'Bookings',
      description: 'Manage trips',
      icon: Calendar,
      href: '/bookings',
      color: 'bg-orange-500'
    }
  ]

  const featuredDestinations: FeaturedDestination[] = [
    { id: '1', name: 'Goa', type: 'Beach Paradise', price: '₹8,999', rating: 4.8 },
    { id: '2', name: 'Kerala', type: 'Backwaters', price: '₹12,999', rating: 4.9 },
    { id: '3', name: 'Rajasthan', type: 'Heritage', price: '₹15,999', rating: 4.7 },
    { id: '4', name: 'Himalayas', type: 'Adventure', price: '₹18,999', rating: 4.9 }
  ]

  const getCategoryIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'beach': return { icon: Hotel, color: 'text-blue-500' }
      case 'backwaters': return { icon: Camera, color: 'text-green-500' }
      case 'heritage': return { icon: Star, color: 'text-orange-500' }
      case 'adventure': return { icon: Car, color: 'text-purple-500' }
      default: return { icon: MapPin, color: 'text-gray-500' }
    }
  }

  return (
    <MobileLayout title="TravelTicketLess">
      <div className="p-4 space-y-6">
        {/* Welcome Section */}
        {user && (
          <div className="bg-gradient-to-r from-primary to-primary/80 text-primary-foreground p-4 rounded-xl">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-lg font-semibold">Welcome back, {user.name}!</h2>
                <p className="text-sm opacity-90">Ready for your next adventure?</p>
              </div>
              <div className="text-right">
                <p className="text-xs opacity-75">Wallet Balance</p>
                <p className="text-lg font-bold">₹{user.walletBalance.toLocaleString('en-IN')}</p>
              </div>
            </div>
          </div>
        )}

        {/* Search Bar */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
          <Input
            placeholder="Search destinations, hotels..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 h-12 text-base"
          />
        </div>

        {/* Quick Actions */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Actions</h3>
          <div className="grid grid-cols-2 gap-4">
            {quickActions.map((action) => {
              const Icon = action.icon
              return (
                <Link key={action.href} href={action.href}>
                  <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4 text-center">
                      <div className={`w-12 h-12 ${action.color} rounded-full flex items-center justify-center mx-auto mb-3`}>
                        <Icon className="h-6 w-6 text-white" />
                      </div>
                      <h4 className="font-medium text-sm">{action.title}</h4>
                      <p className="text-xs text-muted-foreground mt-1">{action.description}</p>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>

        {/* Featured Destinations */}
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold">Trending Destinations</h3>
            <Link href="/destinations">
              <Button variant="ghost" size="sm">
                See All
                <ArrowRight className="h-4 w-4 ml-1" />
              </Button>
            </Link>
          </div>
          
          <div className="space-y-3">
            {featuredDestinations.map((destination) => {
              const { icon: Icon, color } = getCategoryIcon(destination.type)
              return (
                <Link key={destination.id} href={`/destinations/${destination.id}`}>
                  <Card className="hover:shadow-md transition-shadow cursor-pointer">
                    <CardContent className="p-4">
                      <div className="flex items-start gap-3">
                        <div className="w-16 h-16 bg-gradient-to-br from-primary/20 to-primary/5 rounded-lg flex items-center justify-center flex-shrink-0">
                          <Icon className={`h-8 w-8 ${color}`} />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between mb-1">
                            <h4 className="font-semibold truncate">{destination.name}</h4>
                            <Badge variant="secondary" className="text-xs">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              Trending
                            </Badge>
                          </div>
                          <p className="text-sm text-muted-foreground mb-2">{destination.type}</p>
                          <div className="flex items-center justify-between">
                            <span className="text-lg font-bold text-primary">{destination.price}</span>
                            <div className="flex items-center gap-1">
                              <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                              <span className="text-sm">{destination.rating}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              )
            })}
          </div>
        </div>

        {/* AI Trip Planner Banner */}
        <Card className="bg-gradient-to-r from-purple-500 to-pink-500 text-white border-0">
          <CardContent className="p-4">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-white/20 rounded-full flex items-center justify-center flex-shrink-0">
                <Sparkles className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <h4 className="font-semibold">AI Trip Planner</h4>
                <p className="text-sm opacity-90">Get personalized itineraries in seconds</p>
              </div>
              <Link href="/trip-planner">
                <Button variant="secondary" size="sm" className="bg-white/20 hover:bg-white/30 text-white border-white/30">
                  Try Now
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>

        {/* Recent Activity (for logged-in users) */}
        {user && (
          <div>
            <h3 className="text-lg font-semibold mb-4">Recent Activity</h3>
            <Card>
              <CardContent className="p-4">
                <div className="space-y-3">
                  <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    <QrCode className="h-5 w-5 text-primary" />
                    <div className="flex-1">
                      <p className="font-medium text-sm">Digital Pass Ready</p>
                      <p className="text-xs text-muted-foreground">Your Goa trip QR code is generated</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                    <Calendar className="h-5 w-5 text-green-500" />
                    <div className="flex-1">
                      <p className="font-medium text-sm">Trip Planned</p>
                      <p className="text-xs text-muted-foreground">Kerala itinerary for 3 days</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* App Features */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Why TravelTicketLess?</h3>
          <div className="grid grid-cols-1 gap-3">
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                    <QrCode className="h-5 w-5 text-green-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">100% Ticket-less</h4>
                    <p className="text-xs text-muted-foreground">Travel with just QR codes</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center">
                    <Sparkles className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">AI Planning</h4>
                    <p className="text-xs text-muted-foreground">Smart trip recommendations</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-purple-100 rounded-full flex items-center justify-center">
                    <Users className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <h4 className="font-medium text-sm">Group Travel</h4>
                    <p className="text-xs text-muted-foreground">Easy group bookings</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </MobileLayout>
  )
}