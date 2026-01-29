'use client'

import { useState, useEffect } from 'react'
import { useParams, useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Separator } from '@/components/ui/separator'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import { 
  MapPin, 
  Star, 
  Calendar,
  Users,
  DollarSign,
  Heart,
  Share,
  Wifi,
  Car as CarIcon,
  Utensils,
  Waves,
  Shield,
  CheckCircle,
  ArrowLeft,
  Camera,
  Hotel,
  Ticket
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'

interface Listing {
  id: string
  title: string
  description: string
  category: string
  subCategory?: string
  location: string
  city: string
  state?: string
  country: string
  latitude?: number
  longitude?: number
  images: string[]
  amenities: string[]
  price: number
  currency: string
  pricingType: string
  maxGuests?: number
  checkInTime?: string
  checkOutTime?: string
  cancellationPolicy: string
  houseRules?: string
  safetyFeatures: string[]
  accessibility: string[]
  minBookingDays: number
  maxBookingDays?: number
  rating: number
  totalReviews: number
  isFeatured: boolean
  partner: {
    id: string
    businessName: string
    businessType: string
    rating: number
    totalReviews: number
  }
  pricingOptions?: {
    id: string
    name: string
    description: string
    price: number
    maxGuests: number
    amenities: string[]
  }[]
}

export default function ListingDetailPage() {
  const params = useParams()
  const router = useRouter()
  const { user } = useAuth()
  const [listing, setListing] = useState<Listing | null>(null)
  const [loading, setLoading] = useState(true)
  const [selectedImage, setSelectedImage] = useState(0)
  const [selectedPricing, setSelectedPricing] = useState<string>('')
  const [bookingData, setBookingData] = useState({
    serviceDate: '',
    quantity: 1,
    numberOfGuests: 2,
    specialRequests: ''
  })
  const [bookingLoading, setBookingLoading] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    if (params.id) {
      fetchListing(params.id as string)
    }
  }, [params.id])

  const fetchListing = async (id: string) => {
    try {
      setLoading(true)
      const response = await fetch(`/api/listings/${id}`)
      if (response.ok) {
        const data = await response.json()
        setListing(data.listing)
        if (data.listing.pricingOptions?.length > 0) {
          setSelectedPricing(data.listing.pricingOptions[0].id)
        }
      } else {
        setMessage('Listing not found')
      }
    } catch (error) {
      console.error('Failed to fetch listing:', error)
      setMessage('Failed to load listing')
    } finally {
      setLoading(false)
    }
  }

  const handleBooking = async () => {
    if (!user) {
      setMessage('Please login to make a booking')
      return
    }

    if (!bookingData.serviceDate) {
      setMessage('Please select a service date')
      return
    }

    setBookingLoading(true)
    setMessage('')

    try {
      const response = await fetch('/api/bookings', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user.id,
          listingId: listing?.id,
          pricingOptionId: selectedPricing || undefined,
          serviceDate: bookingData.serviceDate,
          quantity: bookingData.quantity,
          numberOfGuests: bookingData.numberOfGuests,
          specialRequests: bookingData.specialRequests
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setMessage('Booking successful! Redirecting to your wallet...')
        setTimeout(() => {
          router.push('/wallet')
        }, 2000)
      } else {
        const error = await response.json()
        setMessage(error.error || 'Booking failed')
      }
    } catch (error) {
      console.error('Booking error:', error)
      setMessage('Failed to make booking')
    } finally {
      setBookingLoading(false)
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'hotel': return Hotel
      case 'tour': return Camera
      case 'activity': return Waves
      case 'transport': return CarIcon
      default: return Ticket
    }
  }

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wifi': return Wifi
      case 'restaurant': return Utensils
      case 'pool': return Waves
      case 'parking': return CarIcon
      default: return CheckCircle
    }
  }

  const formatPrice = (price: number, currency: string, pricingType: string) => {
    const formattedPrice = new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: currency,
      maximumFractionDigits: 0
    }).format(price)

    const pricingText = pricingType.replace('_', ' ')
    return `${formattedPrice} ${pricingText}`
  }

  const getSelectedPrice = () => {
    if (selectedPricing && listing?.pricingOptions) {
      const option = listing.pricingOptions.find(opt => opt.id === selectedPricing)
      return option ? option.price : listing?.price
    }
    return listing?.price
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="container px-4 py-8">
          <div className="max-w-6xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <Skeleton className="h-96 w-full" />
                <Skeleton className="h-48 w-full" />
                <Skeleton className="h-32 w-full" />
              </div>
              <div className="space-y-6">
                <Skeleton className="h-64 w-full" />
                <Skeleton className="h-48 w-full" />
              </div>
            </div>
          </div>
        </div>
      </div>
    )
  }

  if (!listing) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Card className="max-w-md w-full">
          <CardContent className="text-center py-12">
            <Ticket className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">Listing Not Found</h3>
            <p className="text-muted-foreground mb-4">{message}</p>
            <Button asChild>
              <Link href="/listings">Browse Listings</Link>
            </Button>
          </CardContent>
        </Card>
      </div>
    )
  }

  const CategoryIcon = getCategoryIcon(listing.category)

  return (
    <div className="min-h-screen bg-background">
      <div className="container px-4 py-8">
        <div className="max-w-6xl mx-auto">
          {/* Back Button */}
          <Button
            variant="ghost"
            className="mb-6"
            onClick={() => router.back()}
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Listings
          </Button>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2 space-y-6">
              {/* Image Gallery */}
              <Card>
                <CardContent className="p-0">
                  <div className="relative">
                    <div className="h-96 bg-muted flex items-center justify-center">
                      {listing.images.length > 0 ? (
                        <img
                          src={listing.images[selectedImage]}
                          alt={listing.title}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <CategoryIcon className="h-24 w-24 text-muted-foreground" />
                      )}
                    </div>
                    {listing.isFeatured && (
                      <Badge className="absolute top-4 right-4">
                        <Star className="h-3 w-3 mr-1" />
                        Featured
                      </Badge>
                    )}
                  </div>
                  
                  {/* Image Thumbnails */}
                  {listing.images.length > 1 && (
                    <div className="flex gap-2 p-4 overflow-x-auto">
                      {listing.images.map((image, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedImage(index)}
                          className={`flex-shrink-0 w-20 h-20 rounded border-2 overflow-hidden ${
                            selectedImage === index ? 'border-primary' : 'border-muted'
                          }`}
                        >
                          <img
                            src={image}
                            alt={`${listing.title} ${index + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </button>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>

              {/* Title and Basic Info */}
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <CategoryIcon className="h-5 w-5 text-primary" />
                        <Badge variant="secondary">{listing.category}</Badge>
                        {listing.subCategory && (
                          <Badge variant="outline">{listing.subCategory}</Badge>
                        )}
                      </div>
                      <CardTitle className="text-2xl mb-2">{listing.title}</CardTitle>
                      <CardDescription className="flex items-center gap-2 text-base">
                        <MapPin className="h-4 w-4" />
                        {listing.location}
                      </CardDescription>
                    </div>
                    <div className="flex items-center gap-2">
                      <Button variant="ghost" size="sm">
                        <Heart className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Share className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                  
                  <div className="flex items-center gap-4 pt-4">
                    <div className="flex items-center gap-1">
                      <Star className="h-5 w-5 fill-yellow-400 text-yellow-400" />
                      <span className="font-semibold">{listing.rating}</span>
                      <span className="text-muted-foreground">({listing.totalReviews} reviews)</span>
                    </div>
                    <div className="text-sm text-muted-foreground">
                      by {listing.partner.businessName}
                    </div>
                  </div>
                </CardHeader>
              </Card>

              {/* Description */}
              <Card>
                <CardHeader>
                  <CardTitle>About This {listing.category.charAt(0).toUpperCase() + listing.category.slice(1)}</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {listing.description}
                  </p>
                </CardContent>
              </Card>

              {/* Amenities */}
              <Card>
                <CardHeader>
                  <CardTitle>Amenities</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                    {listing.amenities.map((amenity, index) => {
                      const Icon = getAmenityIcon(amenity)
                      return (
                        <div key={index} className="flex items-center gap-2">
                          <Icon className="h-4 w-4 text-primary" />
                          <span className="text-sm">{amenity}</span>
                        </div>
                      )
                    })}
                  </div>
                </CardContent>
              </Card>

              {/* Safety & Accessibility */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                      <Shield className="h-5 w-5" />
                      Safety Features
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {listing.safetyFeatures.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-green-600" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Accessibility</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-2">
                      {listing.accessibility.map((feature, index) => (
                        <div key={index} className="flex items-center gap-2 text-sm">
                          <CheckCircle className="h-4 w-4 text-blue-600" />
                          {feature}
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Policies */}
              <Card>
                <CardHeader>
                  <CardTitle>Policies & Rules</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div>
                    <h4 className="font-medium mb-2">Cancellation Policy</h4>
                    <p className="text-sm text-muted-foreground capitalize">
                      {listing.cancellationPolicy.replace('_', ' ')}
                    </p>
                  </div>
                  
                  {listing.houseRules && (
                    <div>
                      <h4 className="font-medium mb-2">House Rules</h4>
                      <p className="text-sm text-muted-foreground">{listing.houseRules}</p>
                    </div>
                  )}
                  
                  <div>
                    <h4 className="font-medium mb-2">Booking Requirements</h4>
                    <ul className="text-sm text-muted-foreground space-y-1">
                      <li>• Minimum booking: {listing.minBookingDays} {listing.minBookingDays === 1 ? 'day' : 'days'}</li>
                      {listing.maxBookingDays && (
                        <li>• Maximum booking: {listing.maxBookingDays} {listing.maxBookingDays === 1 ? 'day' : 'days'}</li>
                      )}
                      {listing.checkInTime && listing.checkOutTime && (
                        <>
                          <li>• Check-in: {listing.checkInTime}</li>
                          <li>• Check-out: {listing.checkOutTime}</li>
                        </>
                      )}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Booking Sidebar */}
            <div className="space-y-6">
              {/* Booking Card */}
              <Card className="sticky top-24">
                <CardHeader>
                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-primary">
                      {formatPrice(getSelectedPrice() || 0, listing.currency, listing.pricingType)}
                    </span>
                  </div>
                  {listing.maxGuests && (
                    <CardDescription>
                      Up to {listing.maxGuests} {listing.maxGuests === 1 ? 'guest' : 'guests'}
                    </CardDescription>
                  )}
                </CardHeader>
                <CardContent className="space-y-4">
                  {/* Pricing Options */}
                  {listing.pricingOptions && listing.pricingOptions.length > 0 && (
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Select Option</label>
                      <div className="space-y-2">
                        {listing.pricingOptions.map((option) => (
                          <label
                            key={option.id}
                            className={`flex items-center justify-between p-3 border rounded cursor-pointer transition-colors ${
                              selectedPricing === option.id
                                ? 'border-primary bg-primary/5'
                                : 'border-muted hover:bg-muted/50'
                            }`}
                          >
                            <div className="flex-1">
                              <div className="font-medium">{option.name}</div>
                              {option.description && (
                                <div className="text-xs text-muted-foreground">{option.description}</div>
                              )}
                              <div className="text-sm text-primary font-medium">
                                {formatPrice(option.price, listing.currency, listing.pricingType)}
                              </div>
                            </div>
                            <input
                              type="radio"
                              name="pricing"
                              value={option.id}
                              checked={selectedPricing === option.id}
                              onChange={(e) => setSelectedPricing(e.target.value)}
                              className="ml-2"
                            />
                          </label>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Booking Form */}
                  <div className="space-y-3">
                    <div>
                      <label className="text-sm font-medium">Service Date</label>
                      <input
                        type="date"
                        value={bookingData.serviceDate}
                        onChange={(e) => setBookingData(prev => ({ ...prev, serviceDate: e.target.value }))}
                        className="w-full mt-1 px-3 py-2 border rounded-md"
                        min={new Date().toISOString().split('T')[0]}
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="text-sm font-medium">Quantity</label>
                        <input
                          type="number"
                          min="1"
                          max={listing.maxGuests || 10}
                          value={bookingData.quantity}
                          onChange={(e) => setBookingData(prev => ({ ...prev, quantity: parseInt(e.target.value) }))}
                          className="w-full mt-1 px-3 py-2 border rounded-md"
                        />
                      </div>
                      <div>
                        <label className="text-sm font-medium">Guests</label>
                        <input
                          type="number"
                          min="1"
                          max={listing.maxGuests || 10}
                          value={bookingData.numberOfGuests}
                          onChange={(e) => setBookingData(prev => ({ ...prev, numberOfGuests: parseInt(e.target.value) }))}
                          className="w-full mt-1 px-3 py-2 border rounded-md"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-medium">Special Requests (Optional)</label>
                      <textarea
                        value={bookingData.specialRequests}
                        onChange={(e) => setBookingData(prev => ({ ...prev, specialRequests: e.target.value }))}
                        className="w-full mt-1 px-3 py-2 border rounded-md"
                        rows={3}
                        placeholder="Any special requirements or preferences..."
                      />
                    </div>
                  </div>

                  {message && (
                    <Alert>
                      <AlertDescription>{message}</AlertDescription>
                    </Alert>
                  )}

                  <Button
                    className="w-full"
                    onClick={handleBooking}
                    disabled={bookingLoading || !bookingData.serviceDate}
                  >
                    {bookingLoading ? 'Booking...' : 'Book Now'}
                  </Button>

                  <div className="text-xs text-muted-foreground text-center">
                    By booking, you agree to the cancellation policy and house rules
                  </div>
                </CardContent>
              </Card>

              {/* Partner Info */}
              <Card>
                <CardHeader>
                  <CardTitle>Partner Information</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-3">
                    <div>
                      <div className="font-medium">{listing.partner.businessName}</div>
                      <div className="text-sm text-muted-foreground capitalize">
                        {listing.partner.businessType.replace('_', ' ')}
                      </div>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm">{listing.partner.rating}</span>
                      <span className="text-sm text-muted-foreground">
                        ({listing.partner.totalReviews} reviews)
                      </span>
                    </div>
                    <Button variant="outline" size="sm" className="w-full">
                      Contact Partner
                    </Button>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}