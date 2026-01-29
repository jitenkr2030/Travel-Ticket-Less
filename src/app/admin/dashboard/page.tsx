'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs'
import { Skeleton } from '@/components/ui/skeleton'
import { 
  Shield, 
  Users, 
  Building, 
  Calendar, 
  DollarSign, 
  TrendingUp,
  BarChart3,
  Eye,
  Edit,
  Trash2,
  CheckCircle,
  XCircle,
  AlertCircle,
  Hotel,
  Camera,
  Car,
  User,
  Settings
} from 'lucide-react'
import { useAdminAuth } from '@/contexts/AdminAuthContext'

interface PlatformStats {
  totalUsers: number
  totalPartners: number
  totalListings: number
  totalBookings: number
  totalRevenue: number
  activeUsers: number
  activePartners: number
  confirmedBookings: number
}

interface DashboardData {
  stats: PlatformStats
  recentData: {
    users: Array<{
      id: string
      name: string
      email: string
      createdAt: string
      emailVerified: boolean
    }>
    partners: Array<{
      id: string
      businessName: string
      businessType: string
      email: string
      isVerified: boolean
      isActive: boolean
      createdAt: string
    }>
    bookings: Array<{
      id: string
      bookingNumber: string
      status: string
      finalAmount: number
      currency: string
      createdAt: string
      user: {
        name: string
        email: string
      }
      partner: {
        businessName: string
        businessType: string
      }
      bookingItems: Array<{
        listing: {
          title: string
          category: string
        }
      }>
    }>
  }
  analytics: {
    listingsByCategory: Array<{
      category: string
      _count: number
    }>
    monthlyRevenue: Array<{
      month: string
      revenue: number
      bookings: number
    }>
  }
}

export default function AdminDashboard() {
  const { admin, logout } = useAdminAuth()
  const [dashboardData, setDashboardData] = useState<DashboardData | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (admin) {
      fetchDashboardData()
    }
  }, [admin])

  const fetchDashboardData = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/admin/dashboard')
      if (response.ok) {
        const data = await response.json()
        setDashboardData(data)
      }
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error)
    } finally {
      setLoading(false)
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'hotel': return Hotel
      case 'tour': return Camera
      case 'transport': return Car
      default: return Building
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800'
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'cancelled': return 'bg-red-100 text-red-800'
      case 'completed': return 'bg-blue-100 text-blue-800'
      default: return 'bg-gray-100 text-gray-800'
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

  if (!admin) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="text-center">
          <Shield className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
          <h3 className="text-lg font-semibold mb-2">Access Denied</h3>
          <p className="text-muted-foreground mb-4">
            Please login to access the admin dashboard.
          </p>
          <Button asChild>
            <a href="/admin/login">Sign In</a>
          </Button>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
            {Array.from({ length: 8 }).map((_, i) => (
              <Card key={i}>
                <CardHeader className="pb-2">
                  <Skeleton className="h-4 w-20" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-8 w-16" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    )
  }

  const stats = dashboardData?.stats || {
    totalUsers: 0,
    totalPartners: 0,
    totalListings: 0,
    totalBookings: 0,
    totalRevenue: 0,
    activeUsers: 0,
    activePartners: 0,
    confirmedBookings: 0
  }

  const recentData = dashboardData?.recentData || {
    users: [],
    partners: [],
    bookings: []
  }

  const analytics = dashboardData?.analytics || {
    listingsByCategory: [],
    monthlyRevenue: []
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <Shield className="h-8 w-8 text-primary" />
            <div>
              <h1 className="text-xl font-bold">TravelTicketLess Admin</h1>
              <p className="text-sm text-muted-foreground">Platform Management</p>
            </div>
          </div>
          <div className="flex items-center space-x-4">
            <Badge variant="default">
              {admin.username}
            </Badge>
            <Button variant="outline" size="sm" onClick={logout}>
              Logout
            </Button>
          </div>
        </div>
      </header>

      <div className="container px-6 py-8">
        <div className="max-w-7xl mx-auto">
          {/* Platform Overview */}
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-6">Platform Overview</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Users</CardTitle>
                  <Users className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalUsers}</div>
                  <p className="text-xs text-muted-foreground">
                    {stats.activeUsers} active users
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Partners</CardTitle>
                  <Building className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalPartners}</div>
                  <p className="text-xs text-muted-foreground">
                    {stats.activePartners} verified partners
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Bookings</CardTitle>
                  <Calendar className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{stats.totalBookings}</div>
                  <p className="text-xs text-muted-foreground">
                    {stats.confirmedBookings} confirmed
                  </p>
                </CardContent>
              </Card>

              <Card>
                <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{formatCurrency(stats.totalRevenue)}</div>
                  <p className="text-xs text-muted-foreground">
                    Platform earnings
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>

          {/* Management Tabs */}
          <Tabs defaultValue="users" className="space-y-6">
            <TabsList>
              <TabsTrigger value="users">Users</TabsTrigger>
              <TabsTrigger value="partners">Partners</TabsTrigger>
              <TabsTrigger value="bookings">Bookings</TabsTrigger>
              <TabsTrigger value="analytics">Analytics</TabsTrigger>
            </TabsList>

            <TabsContent value="users" className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">User Management</h2>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  View All Users
                </Button>
              </div>

              <div className="space-y-4">
                {recentData.users.map((user) => (
                  <Card key={user.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{user.name}</CardTitle>
                          <CardDescription>{user.email}</CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={user.emailVerified ? "default" : "secondary"}>
                            {user.emailVerified ? "Verified" : "Not Verified"}
                          </Badge>
                          <Button size="sm" variant="outline">
                            <Eye className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Joined {formatDate(user.createdAt)}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="partners" className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Partner Management</h2>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  View All Partners
                </Button>
              </div>

              <div className="space-y-4">
                {recentData.partners.map((partner) => (
                  <Card key={partner.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{partner.businessName}</CardTitle>
                          <CardDescription>{partner.email} • {partner.businessType}</CardDescription>
                        </div>
                        <div className="flex items-center gap-2">
                          <Badge variant={partner.isVerified ? "default" : "secondary"}>
                            {partner.isVerified ? "Verified" : "Pending"}
                          </Badge>
                          <Badge variant={partner.isActive ? "default" : "destructive"}>
                            {partner.isActive ? "Active" : "Inactive"}
                          </Badge>
                          <Button size="sm" variant="outline">
                            <Settings className="h-4 w-4" />
                          </Button>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        Joined {formatDate(partner.createdAt)}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="bookings" className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Recent Bookings</h2>
                <Button variant="outline" size="sm">
                  <Eye className="h-4 w-4 mr-2" />
                  View All Bookings
                </Button>
              </div>

              <div className="space-y-4">
                {recentData.bookings.map((booking) => (
                  <Card key={booking.id}>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">{booking.bookingNumber}</CardTitle>
                          <CardDescription>
                            {booking.user.name} • {booking.partner.businessName}
                          </CardDescription>
                        </div>
                        <div className="text-right">
                          <Badge className={getStatusColor(booking.status)}>
                            {booking.status}
                          </Badge>
                          <div className="text-lg font-bold text-primary mt-1">
                            {formatCurrency(booking.finalAmount)}
                          </div>
                        </div>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-2">
                        {booking.bookingItems.map((item, index) => {
                          const Icon = getCategoryIcon(item.listing.category)
                          return (
                            <div key={index} className="flex items-center gap-3 p-3 bg-muted/50 rounded-lg">
                              <Icon className="h-5 w-5 text-primary" />
                              <div className="flex-1">
                                <div className="font-medium">{item.listing.title}</div>
                                <div className="text-sm text-muted-foreground">
                                  {item.listing.category}
                                </div>
                              </div>
                            </div>
                          )
                        })}
                      </div>
                      <p className="text-sm text-muted-foreground mt-2">
                        Booked {formatDate(booking.createdAt)}
                      </p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </TabsContent>

            <TabsContent value="analytics" className="space-y-4">
              <div className="flex justify-between items-center">
                <h2 className="text-2xl font-bold">Analytics</h2>
                <Button variant="outline" size="sm">
                  <BarChart3 className="h-4 w-4 mr-2" />
                  Export Report
                </Button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>Listings by Category</CardTitle>
                    <CardDescription>
                      Distribution of listings across different categories
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {analytics.listingsByCategory.map((item) => {
                        const Icon = getCategoryIcon(item.category)
                        return (
                          <div key={item.category} className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <Icon className="h-4 w-4 text-primary" />
                              <span className="capitalize">{item.category}</span>
                            </div>
                            <Badge variant="secondary">{item._count}</Badge>
                          </div>
                        )
                      })}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Monthly Revenue</CardTitle>
                    <CardDescription>
                      Revenue trends over the last 6 months
                    </CardDescription>
                  </CardHeader>
                  <CardContent>
                    <div className="h-64 flex items-center justify-center text-muted-foreground">
                      <TrendingUp className="h-12 w-12 mb-2" />
                      <p>Revenue chart will be displayed here</p>
                    </div>
                  </CardContent>
                </Card>
              </div>
            </TabsContent>
          </Tabs>
        </div>
      </div>
    </div>
  )
}