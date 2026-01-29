'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Skeleton } from '@/components/ui/skeleton'
import { 
  Hotel, 
  Calendar, 
  DollarSign, 
  Users, 
  Star,
  TrendingUp,
  QrCode,
  Eye,
  CheckCircle,
  Clock,
  AlertCircle,
  BarChart3,
  Settings,
  LogOut,
  Plus,
  Search,
  Filter
} from 'lucide-react'

interface PartnerStats {
  totalListings: number
  activeListings: number
  totalBookings: number
  pendingBookings: number
  confirmedBookings: number
  totalRevenue: number
  thisMonthRevenue: number
  averageRating: number
  totalReviews: number
}

interface Booking {
  id: string
  bookingNumber: string
  status: string
  totalAmount: number
  currency: string
  createdAt: string
  user: {
    name: string
    email: string
    phone?: string
  }
  bookingItems: {
    listing: {
      title: string
      category: string
    }
    serviceDate: string
    quantity: number
  }[]
}

interface Listing {
  id: string
  title: string
  category: string
  price: number
  currency: string
  pricingType: string
  isActive: boolean
  rating: number
  totalReviews: number
  createdAt: string
}

export default function PartnerDashboard() {
  const [stats, setStats] = useState<PartnerStats | null>(null)
  const [bookings, setBookings] = useState<Booking[]>([])
  const [listings, setListings] = useState<Listing[]>([])
  const [loading, setLoading] = useState(true)
  const [activeTab, setActiveTab] = useState('overview')

  useEffect(() => {
    // Simulate fetching partner data
    fetchPartnerData()
  }, [])

  const fetchPartnerData = async () => {
    try {
      setLoading(true)
      
      // Simulate API calls with mock data
      setTimeout(() => {
        setStats({
          totalListings: 12,
          activeListings: 10,
          totalBookings: 156,
          pendingBookings: 8,
          confirmedBookings: 124,
          totalRevenue: 2450000,
          thisMonthRevenue: 385000,
          averageRating: 4.6,
          totalReviews: 89
        })

        setBookings([
          {
            id: '1',
            bookingNumber: 'TT12345678',
            status: 'pending',
            totalAmount: 8000,
            currency: 'INR',
            createdAt: '2024-01-15T10:30:00Z',
            user: {
              name: 'Rahul Sharma',
              email: 'rahul@example.com',
              phone: '+919876543210'
            },
            bookingItems: [
              {
                listing: {
                  title: 'Sea View Paradise Resort - Goa',
                  category: 'hotel'
                },
                serviceDate: '2024-02-15',
                quantity: 2
              }
            ]
          },
          {
            id: '2',
            bookingNumber: 'TT12345679',
            status: 'confirmed',
            totalAmount: 25000,
            currency: 'INR',
            createdAt: '2024-01-14T15:45:00Z',
            user: {
              name: 'Priya Patel',
              email: 'priya@example.com',
              phone: '+919876543211'
            },
            bookingItems: [
              {
                listing: {
                  title: 'North India Cultural Tour',
                  category: 'tour'
                },
                serviceDate: '2024-02-20',
                quantity: 1
              }
            ]
          }
        ])

        setListings([
          {
            id: '1',
            title: 'Sea View Paradise Resort - Goa',
            category: 'hotel',
            price: 8000,
            currency: 'INR',
            pricingType: 'per_night',
            isActive: true,
            rating: 4.5,
            totalReviews: 128,
            createdAt: '2024-01-01T00:00:00Z'
          },
          {
            id: '2',
            title: 'Water Sports Adventure - Goa',
            category: 'activity',
            price: 3500,
            currency: 'INR',
            pricingType: 'per_person',
            isActive: true,
            rating: 4.6,
            totalReviews: 203,
            createdAt: '2024-01-05T00:00:00Z'
          }
        ])

        setLoading(false)
      }, 1500)
    } catch (error) {
      console.error('Failed to fetch partner data:', error)
      setLoading(false)
    }
  }

  const handleCheckIn = async (bookingId: string) => {
    // Simulate QR code scanning and check-in
    try {
      const response = await fetch('/api/qr-code/validate', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bookingId,
          partnerId: 'partner-1', // This would come from auth
          action: 'check-in'
        }),
      })

      if (response.ok) {
        // Update booking status
        setBookings(prev => prev.map(booking => 
          booking.id === bookingId 
            ? { ...booking, status: 'completed' }
            : booking
        ))
      }
    } catch (error) {
      console.error('Check-in error:', error)
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'completed': return 'bg-blue-100 text-blue-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'hotel': return Hotel
      case 'tour': return Calendar
      case 'activity': return Users
      case 'transport': return TrendingUp
      default: return Settings
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-7xl mx-auto">
          <div className="mb-8">
            <Skeleton className="h-8 w-64 mb-2" />
            <Skeleton className="h-4 w-96" />
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <Skeleton key={i} className="h-32 w-full" />
            ))}
          </div>
          <Skeleton className="h-96 w-full" />
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="border-b bg-background">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex justify-between items-center">
            <div>
              <h1 className="text-2xl font-bold">Partner Dashboard</h1>
              <p className="text-muted-foreground">Manage your listings and bookings</p>
            </div>
            <div className="flex items-center gap-4">
              <Button variant="outline" size="sm">
                <Settings className="h-4 w-4 mr-2" />
                Settings
              </Button>
              <Button variant="outline" size="sm">
                <LogOut className="h-4 w-4 mr-2" />
                Logout
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Listings</CardTitle>
              <Hotel className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalListings}</div>
              <p className="text-xs text-muted-foreground">
                {stats?.activeListings} active
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
              <Calendar className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.totalBookings}</div>
              <p className="text-xs text-muted-foreground">
                {stats?.pendingBookings} pending
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
              <DollarSign className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{formatCurrency(stats?.totalRevenue || 0)}</div>
              <p className="text-xs text-muted-foreground">
                {formatCurrency(stats?.thisMonthRevenue || 0)} this month
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Average Rating</CardTitle>
              <Star className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stats?.averageRating}</div>
              <p className="text-xs text-muted-foreground">
                {stats?.totalReviews} reviews
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Main Content */}
        <Tabs value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="overview">Overview</TabsTrigger>
            <TabsTrigger value="bookings">Bookings</TabsTrigger>
            <TabsTrigger value="listings">Listings</TabsTrigger>
            <TabsTrigger value="analytics">Analytics</TabsTrigger>
          </TabsList>

          <TabsContent value="overview" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {/* Recent Bookings */}
              <Card>
                <CardHeader>
                  <CardTitle>Recent Bookings</CardTitle>
                  <CardDescription>Latest booking requests</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {bookings.slice(0, 5).map((booking) => (
                      <div key={booking.id} className="flex items-center justify-between p-3 border rounded-lg">
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-medium">{booking.bookingNumber}</span>
                            <Badge className={getStatusColor(booking.status)}>
                              {booking.status}
                            </Badge>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            {booking.user.name} • {formatDate(booking.createdAt)}
                          </div>
                        </div>
                        <div className="text-right">
                          <div className="font-medium">{formatCurrency(booking.totalAmount)}</div>
                          {booking.status === 'confirmed' && (
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => handleCheckIn(booking.id)}
                            >
                              <QrCode className="h-4 w-4 mr-1" />
                              Check-in
                            </Button>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle>Quick Actions</CardTitle>
                  <CardDescription>Common tasks and shortcuts</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <Button className="w-full justify-start">
                    <Plus className="h-4 w-4 mr-2" />
                    Add New Listing
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <QrCode className="h-4 w-4 mr-2" />
                    Scan QR Code
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <BarChart3 className="h-4 w-4 mr-2" />
                    View Reports
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Settings className="h-4 w-4 mr-2" />
                    Partner Settings
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="bookings" className="space-y-6">
            <Card>
              <CardHeader>
                <div className="flex justify-between items-center">
                  <div>
                    <CardTitle>All Bookings</CardTitle>
                    <CardDescription>Manage your booking requests</CardDescription>
                  </div>
                  <div className="flex gap-2">
                    <Button variant="outline" size="sm">
                      <Search className="h-4 w-4 mr-2" />
                      Search
                    </Button>
                    <Button variant="outline" size="sm">
                      <Filter className="h-4 w-4 mr-2" />
                      Filter
                    </Button>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {bookings.map((booking) => (
                    <div key={booking.id} className="border rounded-lg p-4">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <span className="font-semibold">{booking.bookingNumber}</span>
                            <Badge className={getStatusColor(booking.status)}>
                              {booking.status}
                            </Badge>
                          </div>
                          <div className="text-sm text-muted-foreground">
                            Customer: {booking.user.name} ({booking.user.email})
                          </div>
                          {booking.user.phone && (
                            <div className="text-sm text-muted-foreground">
                              Phone: {booking.user.phone}
                            </div>
                          )}
                        </div>
                        <div className="text-right">
                          <div className="text-lg font-bold">{formatCurrency(booking.totalAmount)}</div>
                          <div className="text-sm text-muted-foreground">
                            {formatDate(booking.createdAt)}
                          </div>
                        </div>
                      </div>
                      
                      <div className="border-t pt-4">
                        <div className="text-sm font-medium mb-2">Booking Details:</div>
                        {booking.bookingItems.map((item, index) => {
                          const Icon = getCategoryIcon(item.listing.category)
                          return (
                            <div key={index} className="flex items-center gap-2 text-sm">
                              <Icon className="h-4 w-4 text-muted-foreground" />
                              <span>{item.listing.title}</span>
                              <span className="text-muted-foreground">•</span>
                              <span>{item.quantity} {item.quantity === 1 ? 'guest' : 'guests'}</span>
                              <span className="text-muted-foreground">•</span>
                              <span>{formatDate(item.serviceDate)}</span>
                            </div>
                          )
                        })}
                      </div>

                      {booking.status === 'confirmed' && (
                        <div className="flex justify-end mt-4">
                          <Button
                            size="sm"
                            onClick={() => handleCheckIn(booking.id)}
                          >
                            <QrCode className="h-4 w-4 mr-2" />
                            Process Check-in
                          </Button>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="listings" className="space-y-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold">Your Listings</h2>
                <p className="text-muted-foreground">Manage your properties and services</p>
              </div>
              <Button>
                <Plus className="h-4 w-4 mr-2" />
                Add Listing
              </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {listings.map((listing) => {
                const Icon = getCategoryIcon(listing.category)
                return (
                  <Card key={listing.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <CardTitle className="text-lg line-clamp-1">{listing.title}</CardTitle>
                          <CardDescription className="flex items-center gap-1">
                            <Icon className="h-3 w-3" />
                            {listing.category}
                          </CardDescription>
                        </div>
                        <Badge variant={listing.isActive ? 'default' : 'secondary'}>
                          {listing.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-lg font-bold text-primary">
                            {formatCurrency(listing.price)}
                          </span>
                          <div className="flex items-center gap-1 text-sm">
                            <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                            {listing.rating} ({listing.totalReviews})
                          </div>
                        </div>
                        <div className="text-sm text-muted-foreground">
                          {listing.pricingType.replace('_', ' ')}
                        </div>
                      </div>
                      <div className="flex gap-2 mt-4">
                        <Button variant="outline" size="sm" className="flex-1">
                          <Eye className="h-4 w-4 mr-1" />
                          View
                        </Button>
                        <Button variant="outline" size="sm" className="flex-1">
                          <Settings className="h-4 w-4 mr-1" />
                          Edit
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>
          </TabsContent>

          <TabsContent value="analytics" className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>Revenue Overview</CardTitle>
                  <CardDescription>Monthly revenue trends</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    <BarChart3 className="h-12 w-12 mb-2" />
                    <p>Revenue chart would be displayed here</p>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Booking Trends</CardTitle>
                  <CardDescription>Booking volume over time</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="h-64 flex items-center justify-center text-muted-foreground">
                    <TrendingUp className="h-12 w-12 mb-2" />
                    <p>Booking trends chart would be displayed here</p>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  )
}