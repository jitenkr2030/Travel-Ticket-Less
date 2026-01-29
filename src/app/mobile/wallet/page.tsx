'use client'

import { useState, useEffect } from 'react'
import { MobileLayout } from '@/components/mobile/MobileLayout'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import { 
  QrCode, 
  Calendar, 
  MapPin, 
  Users, 
  Clock,
  CheckCircle,
  AlertCircle,
  Download,
  Share,
  RefreshCw,
  Ticket,
  Hotel,
  Camera,
  Car,
  CreditCard
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

interface Booking {
  id: string
  bookingNumber: string
  status: string
  totalAmount: number
  currency: string
  bookingType: string
  checkInDate?: string
  checkOutDate?: string
  numberOfGuests: number
  qrCode?: string
  qrCodeExpiry?: string
  isQrCodeUsed: boolean
  bookingItems: {
    listing: {
      title: string
      category: string
      location: string
    }
    serviceDate: string
    quantity: number
  }[]
}

export default function MobileWalletPage() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState<Booking[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedBooking, setSelectedBooking] = useState<Booking | null>(null)
  const [generatingQR, setGeneratingQR] = useState<string | null>(null)

  useEffect(() => {
    if (user) {
      fetchBookings()
    }
  }, [user])

  const fetchBookings = async () => {
    try {
      setLoading(true)
      const response = await fetch('/api/bookings')
      if (response.ok) {
        const data = await response.json()
        setBookings(data.bookings || [])
      }
    } catch (error) {
      console.error('Failed to fetch bookings:', error)
    } finally {
      setLoading(false)
    }
  }

  const generateQRCode = async (bookingId: string) => {
    try {
      setGeneratingQR(bookingId)
      const response = await fetch('/api/qr-code', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bookingId,
          userId: user?.id
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setBookings(prev => prev.map(booking => 
          booking.id === bookingId 
            ? { ...booking, qrCode: data.qrCode, qrCodeExpiry: data.qrCodeExpiry }
            : booking
        ))
      }
    } catch (error) {
      console.error('Failed to generate QR code:', error)
    } finally {
      setGeneratingQR(null)
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'hotel': return { icon: Hotel, color: 'text-blue-500' }
      case 'tour': return { icon: Camera, color: 'text-green-500' }
      case 'transport': return { icon: Car, color: 'text-purple-500' }
      default: return { icon: Ticket, color: 'text-gray-500' }
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'confirmed': return 'bg-green-100 text-green-800 border-green-200'
      case 'pending': return 'bg-yellow-100 text-yellow-800 border-yellow-200'
      case 'cancelled': return 'bg-red-100 text-red-800 border-red-200'
      case 'completed': return 'bg-blue-100 text-blue-800 border-blue-200'
      default: return 'bg-gray-100 text-gray-800 border-gray-200'
    }
  }

  const isQRCodeExpired = (expiryDate?: string) => {
    if (!expiryDate) return false
    return new Date() > new Date(expiryDate)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  if (!user) {
    return (
      <MobileLayout title="My Wallet">
        <div className="p-4">
          <Alert>
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>
              Please login to access your digital wallet.
            </AlertDescription>
          </Alert>
        </div>
      </MobileLayout>
    )
  }

  if (loading) {
    return (
      <MobileLayout title="My Wallet">
        <div className="p-4 space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}>
              <CardContent className="p-4">
                <Skeleton className="h-6 w-3/4 mb-2" />
                <Skeleton className="h-4 w-1/2 mb-4" />
                <Skeleton className="h-32 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      </MobileLayout>
    )
  }

  if (bookings.length === 0) {
    return (
      <MobileLayout title="My Wallet">
        <div className="p-4">
          <Card>
            <CardContent className="text-center py-12">
              <Ticket className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold mb-2">No bookings yet</h3>
              <p className="text-muted-foreground mb-4">
                Start by exploring destinations and planning your trip!
              </p>
              <Button className="w-full">
                Explore Destinations
              </Button>
            </CardContent>
          </Card>
        </div>
      </MobileLayout>
    )
  }

  return (
    <MobileLayout title="My Wallet">
      <div className="p-4 space-y-4">
        {/* Wallet Balance Card */}
        <Card className="bg-gradient-to-r from-primary to-primary/80 text-white border-0">
          <CardContent className="p-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-2">
                <CreditCard className="h-5 w-5" />
                <span className="font-medium">Wallet Balance</span>
              </div>
              <Badge variant="secondary" className="bg-white/20 text-white border-white/30">
                {user.membershipLevel}
              </Badge>
            </div>
            <div className="text-2xl font-bold mb-1">
              ₹{user.walletBalance.toLocaleString('en-IN')}
            </div>
            <p className="text-sm opacity-90">Available for bookings</p>
          </CardContent>
        </Card>

        {/* Active Passes */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Your Digital Passes</h3>
          <div className="space-y-4">
            {bookings.map((booking) => {
              const isExpired = isQRCodeExpired(booking.qrCodeExpiry)
              const hasValidQR = booking.qrCode && !isExpired && !booking.isQrCodeUsed
              
              return (
                <Card key={booking.id} className="overflow-hidden">
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between">
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <span className="font-semibold text-sm">{booking.bookingNumber}</span>
                          <Badge className={getStatusColor(booking.status)} variant="outline">
                            {booking.status}
                          </Badge>
                        </div>
                        <CardDescription className="text-xs">
                          {booking.bookingItems.map((item, index) => {
                            const { icon, color } = getCategoryIcon(item.listing.category)
                            return (
                              <div key={index} className="flex items-center gap-1">
                                <icon className={`h-3 w-3 ${color}`} />
                                <span>{item.listing.title}</span>
                                {index < booking.bookingItems.length - 1 && ', '}
                              </div>
                            )
                          })}
                        </CardDescription>
                      </div>
                      <div className="text-right">
                        <div className="text-lg font-bold text-primary">
                          {formatCurrency(booking.totalAmount)}
                        </div>
                        <div className="text-xs text-muted-foreground">
                          {booking.numberOfGuests} {booking.numberOfGuests === 1 ? 'Guest' : 'Guests'}
                        </div>
                      </div>
                    </div>
                  </CardHeader>
                  
                  <CardContent className="pt-0">
                    {/* Trip Details */}
                    <div className="grid grid-cols-2 gap-3 mb-4 text-xs">
                      {booking.checkInDate && (
                        <div className="flex items-center gap-1">
                          <Calendar className="h-3 w-3 text-muted-foreground" />
                          <span>{formatDate(booking.checkInDate)}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-1">
                        <MapPin className="h-3 w-3 text-muted-foreground" />
                        <span className="truncate">{booking.bookingItems[0]?.listing.location}</span>
                      </div>
                    </div>

                    {/* QR Code Section */}
                    <div className="border-t pt-4">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <QrCode className="h-4 w-4 text-primary" />
                          <span className="font-medium text-sm">Digital Pass</span>
                          {hasValidQR && (
                            <Badge variant="secondary" className="text-xs">
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Active
                            </Badge>
                          )}
                          {booking.isQrCodeUsed && (
                            <Badge variant="outline" className="text-xs">
                              Used
                            </Badge>
                          )}
                          {isExpired && (
                            <Badge variant="destructive" className="text-xs">
                              <AlertCircle className="h-3 w-3 mr-1" />
                              Expired
                            </Badge>
                          )}
                        </div>
                      </div>

                      {hasValidQR ? (
                        <div className="space-y-3">
                          <div className="flex justify-center">
                            <div className="p-3 bg-white rounded-lg border">
                              <img 
                                src={booking.qrCode} 
                                alt="QR Code" 
                                className="w-32 h-32"
                              />
                            </div>
                          </div>
                          
                          <div className="flex gap-2">
                            <Button variant="outline" size="sm" className="flex-1">
                              <Download className="h-4 w-4 mr-1" />
                              Save
                            </Button>
                            <Button variant="outline" size="sm" className="flex-1">
                              <Share className="h-4 w-4 mr-1" />
                              Share
                            </Button>
                          </div>

                          {booking.qrCodeExpiry && (
                            <div className="text-center text-xs text-muted-foreground">
                              <Clock className="h-3 w-3 inline mr-1" />
                              Valid until {formatDate(booking.qrCodeExpiry)}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div className="text-center py-6">
                          <QrCode className="h-8 w-8 mx-auto mb-2 text-muted-foreground" />
                          <p className="text-xs text-muted-foreground mb-3">
                            {booking.status !== 'confirmed' 
                              ? 'QR code will be available once booking is confirmed'
                              : isExpired 
                                ? 'QR code has expired. Generate a new one.'
                                : booking.isQrCodeUsed
                                  ? 'QR code has been used for check-in'
                                  : 'Generate QR code for check-in'
                            }
                          </p>
                          {!hasValidQR && booking.status === 'confirmed' && (
                            <Button
                              size="sm"
                              onClick={() => generateQRCode(booking.id)}
                              disabled={generatingQR === booking.id}
                              className="w-full"
                            >
                              {generatingQR === booking.id ? (
                                <RefreshCw className="h-4 w-4 animate-spin mr-2" />
                              ) : (
                                <QrCode className="h-4 w-4 mr-2" />
                              )}
                              Generate QR Code
                            </Button>
                          )}
                        </div>
                      )}
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </div>
    </MobileLayout>
  )
}