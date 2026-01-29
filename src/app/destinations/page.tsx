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
  MapPin, 
  Filter, 
  Heart, 
  Calendar, 
  DollarSign,
  Star,
  TrendingUp,
  Globe,
  Mountain,
  Umbrella,
  Camera,
  Building
} from 'lucide-react'

interface Destination {
  id: string
  name: string
  description: string
  country: string
  state?: string
  city?: string
  category: string
  bestTimeToVisit?: string
  averageStay?: string
  averageBudget?: string
  images: string[]
  isTrending: boolean
  isPopular: boolean
  createdAt: string
}

const categories = [
  { value: 'all', label: 'All Categories', icon: Globe },
  { value: 'beach', label: 'Beach', icon: Umbrella },
  { value: 'mountain', label: 'Mountain', icon: Mountain },
  { value: 'heritage', label: 'Heritage', icon: Building },
  { value: 'adventure', label: 'Adventure', icon: Camera },
  { value: 'spiritual', label: 'Spiritual', icon: Star },
]

const countries = [
  { value: 'all', label: 'All Countries' },
  { value: 'India', label: 'India' },
  { value: 'Thailand', label: 'Thailand' },
  { value: 'Malaysia', label: 'Malaysia' },
  { value: 'Singapore', label: 'Singapore' },
  { value: 'UAE', label: 'UAE' },
]

export default function DestinationsPage() {
  const [destinations, setDestinations] = useState<Destination[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedCountry, setSelectedCountry] = useState('all')
  const [showFilters, setShowFilters] = useState(false)
  const [pagination, setPagination] = useState({
    total: 0,
    limit: 12,
    offset: 0,
    hasMore: false
  })

  const fetchDestinations = async (reset = false) => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        limit: pagination.limit.toString(),
        offset: reset ? '0' : pagination.offset.toString(),
      })

      if (searchQuery) params.append('search', searchQuery)
      if (selectedCategory !== 'all') params.append('category', selectedCategory)
      if (selectedCountry !== 'all') params.append('country', selectedCountry)

      const response = await fetch(`/api/destinations?${params}`)
      if (response.ok) {
        const data = await response.json()
        if (reset) {
          setDestinations(data.destinations)
        } else {
          setDestinations(prev => [...prev, ...data.destinations])
        }
        setPagination(data.pagination)
      }
    } catch (error) {
      console.error('Failed to fetch destinations:', error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchDestinations(true)
  }, [searchQuery, selectedCategory, selectedCountry])

  const loadMore = () => {
    const newOffset = pagination.offset + pagination.limit
    setPagination(prev => ({ ...prev, offset: newOffset }))
    fetchDestinations(false)
  }

  const getCategoryIcon = (category: string) => {
    const categoryData = categories.find(c => c.value === category)
    return categoryData?.icon || Globe
  }

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    fetchDestinations(true)
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <div className="sticky top-16 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container px-4 py-4">
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <div>
              <h1 className="text-2xl font-bold">Explore Destinations</h1>
              <p className="text-muted-foreground">Discover your next adventure</p>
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
                  placeholder="Search destinations..."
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

                <Select value={selectedCountry} onValueChange={setSelectedCountry}>
                  <SelectTrigger className="w-full md:w-48">
                    <SelectValue placeholder="Country" />
                  </SelectTrigger>
                  <SelectContent>
                    {countries.map((country) => (
                      <SelectItem key={country.value} value={country.value}>
                        {country.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </form>
        </div>
      </div>

      {/* Destinations Grid */}
      <div className="container px-4 py-8">
        {loading && destinations.length === 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {Array.from({ length: 8 }).map((_, i) => (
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
        ) : destinations.length === 0 ? (
          <div className="text-center py-12">
            <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No destinations found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {destinations.map((destination) => {
                const CategoryIcon = getCategoryIcon(destination.category)
                return (
                  <Card key={destination.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer group">
                    <div className="relative h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                      <CategoryIcon className="h-12 w-12 text-primary/50 group-hover:text-primary transition-colors" />
                      {destination.isTrending && (
                        <Badge className="absolute top-2 right-2" variant="secondary">
                          <TrendingUp className="h-3 w-3 mr-1" />
                          Trending
                        </Badge>
                      )}
                      {destination.isPopular && (
                        <Badge className="absolute top-2 left-2">
                          <Star className="h-3 w-3 mr-1" />
                          Popular
                        </Badge>
                      )}
                    </div>
                    <CardHeader>
                      <div className="flex justify-between items-start">
                        <div className="flex-1">
                          <CardTitle className="text-lg line-clamp-1">{destination.name}</CardTitle>
                          <CardDescription className="flex items-center gap-1">
                            <MapPin className="h-3 w-3" />
                            {destination.city && `${destination.city}, `}{destination.country}
                          </CardDescription>
                        </div>
                        <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                          <Heart className="h-4 w-4" />
                        </Button>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground line-clamp-2 mb-4">
                        {destination.description}
                      </p>
                      
                      <div className="space-y-2 text-sm">
                        {destination.averageBudget && (
                          <div className="flex items-center gap-2">
                            <DollarSign className="h-4 w-4 text-muted-foreground" />
                            <span>{destination.averageBudget}</span>
                          </div>
                        )}
                        {destination.averageStay && (
                          <div className="flex items-center gap-2">
                            <Calendar className="h-4 w-4 text-muted-foreground" />
                            <span>{destination.averageStay}</span>
                          </div>
                        )}
                        {destination.bestTimeToVisit && (
                          <div className="flex items-center gap-2">
                            <Star className="h-4 w-4 text-muted-foreground" />
                            <span>Best: {destination.bestTimeToVisit}</span>
                          </div>
                        )}
                      </div>

                      <Button className="w-full mt-4">
                        Explore
                      </Button>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Load More */}
            {pagination.hasMore && (
              <div className="text-center mt-8">
                <Button 
                  onClick={loadMore} 
                  disabled={loading}
                  variant="outline"
                >
                  {loading ? 'Loading...' : 'Load More'}
                </Button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  )
}