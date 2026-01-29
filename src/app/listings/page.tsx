'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Skeleton } from '@/components/ui/skeleton'
import { 
  Search, 
  Filter, 
  MapPin, 
  Star, 
  Calendar,
  Users,
  DollarSign,
  Hotel,
  Camera,
  Car,
  Ticket,
  Heart,
  Wifi,
  Car as CarIcon,
  Utensils,
  Waves
} from 'lucide-react'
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
  images: string[]
  amenities: string[]
  price: number
  currency: string
  pricingType: string
  maxGuests?: number
  checkInTime?: string
  checkOutTime?: string
  rating: number
  totalReviews: number
  isFeatured: boolean
  partner: {
    businessName: string
    businessType: string
    rating: number
  }
  pricingOptions?: {
    id: string
    name: string
    price: number
    maxGuests: number
  }[]
}

const categories = [
  { value: 'all', label: 'All Categories', icon: Ticket },
  { value: 'hotel', label: 'Hotels', icon: Hotel },
  { value: 'tour', label: 'Tours', icon: Camera },
  { value: 'activity', label: 'Activities', icon: Waves },
  { value: 'transport', label: 'Transport', icon: Car },
]

const pricingTypes = [
  { value: 'all', label: 'All Pricing' },
  { value: 'per_night', label: 'Per Night' },
  { value: 'per_person', label: 'Per Person' },
  { value: 'per_trip', label: 'Per Trip' },
  { value: 'per_group', label: 'Per Group' },
]

export default function ListingsPage() {
  const [listings, setListings] = useState<Listing[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedPricing, setSelectedPricing] = useState('all')
  const [sortBy, setSortBy] = useState('featured')
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    fetchListings()
  }, [searchQuery, selectedCategory, selectedPricing, sortBy])

  const fetchListings = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        ...(searchQuery && { search: searchQuery }),
        ...(selectedCategory !== 'all' && { category: selectedCategory }),
        ...(selectedPricing !== 'all' && { pricingType: selectedPricing }),
        sortBy
      })

      const response = await fetch(`/api/listings?${params}`)
      if (response.ok) {
        const data = await response.json()
        setListings(data.listings || [])
      }
    } catch (error) {
      console.error('Failed to fetch listings:', error)
    } finally {
      setLoading(false)
    }
  }

  const getCategoryIcon = (category: string) => {
    const categoryData = categories.find(c => c.value === category)
    return categoryData?.icon || Ticket
  }

  const getAmenityIcon = (amenity: string) => {
    switch (amenity.toLowerCase()) {
      case 'wifi': return Wifi
      case 'restaurant': return Utensils
      case 'pool': return Waves
      case 'parking': return CarIcon
      default: return Star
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

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    fetchListings()
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-16 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container px-4 py-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold">Explore Listings</h1>
              <p className="text-muted-foreground">Find hotels, tours, activities, and transport</p>
            </div>
            
            <Button
              variant="outline"
              onClick={() => setShowFilters(!showFilters)}
              className="md:hidden"
            >
              <Filter className="h-4 w-4 mr-2" />
              Filters
            </Button>
          </div>

          {/* Search and Filters */}
          <form onSubmit={handleSearch} className="mt-4 space-y-4">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search listings..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              <Button type="submit">Search</Button>
            </div>

            <div className={`${showFilters ? 'block' : 'hidden md:block'}`}>
              <div className="flex flex-wrap gap-4">
                <Select value={selectedCategory} onValueChange={setSelectedCategory}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    {categories.map((category) => {
                      const Icon = category.icon
                      return (
                        <SelectItem key={category.value} value={category.value}>
                          <div className="flex items-center gap-2">
                            <Icon className="h-4 w-4" />
                            {category.label}
                          </div>
                        </SelectItem>
                      )
                    })}
                  </SelectContent>
                </Select>

                <Select value={selectedPricing} onValueChange={setSelectedPricing}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Pricing Type" />
                  </SelectTrigger>
                  <SelectContent>
                    {pricingTypes.map((type) => (
                      <SelectItem key={type.value} value={type.value}>
                        {type.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Sort By" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="featured">Featured</SelectItem>
                    <SelectItem value="price-low">Price: Low to High</SelectItem>
                    <SelectItem value="price-high">Price: High to Low</SelectItem>
                    <SelectItem value="rating">Highest Rated</SelectItem>
                    <SelectItem value="reviews">Most Reviews</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Listings Grid */}
      <div className="container px-4 py-8">
        {loading ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i} className="overflow-hidden">
                <Skeleton className="h-48 w-full" />
                <CardHeader>
                  <Skeleton className="h-6 w-3/4" />
                  <Skeleton className="h-4 w-1/2" />
                </CardHeader>
                <CardContent>
                  <Skeleton className="h-4 w-full mb-2" />
                  <Skeleton className="h-4 w-2/3" />
                </CardContent>
              </Card>
            ))}
          </div>
        ) : listings.length === 0 ? (
          <div className="text-center py-12">
            <Ticket className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No listings found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {listings.map((listing) => {
              const CategoryIcon = getCategoryIcon(listing.category)
              return (
                <Card key={listing.id} className="overflow-hidden hover:shadow-lg transition-shadow group">
                  <div className="relative h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                    {listing.images.length > 0 ? (
                      <img 
                        src={listing.images[0]} 
                        alt={listing.title}
                        className="w-full h-full object-cover"
                      />
                    ) : (
                      <CategoryIcon className="h-12 w-12 text-primary/50 group-hover:text-primary transition-colors" />
                    )}
                    {listing.isFeatured && (
                      <Badge className="absolute top-2 right-2">
                        <Star className="h-3 w-3 mr-1" />
                        Featured
                      </Badge>
                    )}
                    <Button
                      variant="ghost"
                      size="sm"
                      className="absolute top-2 left-2 h-8 w-8 p-0 bg-white/80 hover:bg-white"
                    >
                      <Heart className="h-4 w-4" />
                    </Button>
                  </div>
                  <CardHeader>
                    <div className="flex justify-between items-start">
                      <div className="flex-1">
                        <CardTitle className="text-lg line-clamp-1">{listing.title}</CardTitle>
                        <CardDescription className="flex items-center gap-1">
                          <MapPin className="h-3 w-3" />
                          {listing.location}
                        </CardDescription>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 mt-2">
                      <Badge variant="secondary" className="text-xs">
                        <CategoryIcon className="h-3 w-3 mr-1" />
                        {listing.category}
                      </Badge>
                      <div className="flex items-center gap-1 text-xs text-muted-foreground">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        {listing.rating} ({listing.totalReviews})
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                      {listing.description}
                    </p>
                    
                    {/* Key Amenities */}
                    <div className="flex flex-wrap gap-1 mb-4">
                      {listing.amenities.slice(0, 3).map((amenity, index) => {
                        const Icon = getAmenityIcon(amenity)
                        return (
                          <div key={index} className="flex items-center gap-1 text-xs text-muted-foreground">
                            <Icon className="h-3 w-3" />
                            {amenity}
                          </div>
                        )
                      })}
                      {listing.amenities.length > 3 && (
                        <span className="text-xs text-muted-foreground">
                          +{listing.amenities.length - 3} more
                        </span>
                      )}
                    </div>

                    {/* Pricing */}
                    <div className="space-y-2 mb-4">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-bold text-primary">
                          {formatPrice(listing.price, listing.currency, listing.pricingType)}
                        </span>
                        {listing.maxGuests && (
                          <div className="flex items-center gap-1 text-sm text-muted-foreground">
                            <Users className="h-4 w-4" />
                            Max {listing.maxGuests}
                          </div>
                        )}
                      </div>
                      {listing.checkInTime && listing.checkOutTime && (
                        <div className="text-xs text-muted-foreground">
                          Check-in: {listing.checkInTime} | Check-out: {listing.checkOutTime}
                        </div>
                      )}
                    </div>

                    {/* Partner Info */}
                    <div className="flex items-center justify-between text-xs text-muted-foreground mb-4">
                      <span>{listing.partner.businessName}</span>
                      <div className="flex items-center gap-1">
                        <Star className="h-3 w-3 fill-yellow-400 text-yellow-400" />
                        {listing.partner.rating}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-2">
                      <Link href={`/listings/${listing.id}`} className="flex-1">
                        <Button className="w-full" size="sm">
                          View Details
                        </Button>
                      </Link>
                      <Button variant="outline" size="sm">
                        <Calendar className="h-4 w-4" />
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}
      </div>
    </div>
  )
}