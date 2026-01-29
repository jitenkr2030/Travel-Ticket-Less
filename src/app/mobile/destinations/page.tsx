'use client'

import { useState, useEffect } from 'react'
import { MobileLayout } from '@/components/mobile/MobileLayout'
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
  SlidersHorizontal,
  ChevronDown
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
  { value: 'all', label: 'All' },
  { value: 'beach', label: 'Beach' },
  { value: 'mountain', label: 'Mountain' },
  { value: 'heritage', label: 'Heritage' },
  { value: 'adventure', label: 'Adventure' },
  { value: 'spiritual', label: 'Spiritual' },
]

const sortByOptions = [
  { value: 'trending', label: 'Trending' },
  { value: 'popular', label: 'Popular' },
  { value: 'price-low', label: 'Price: Low to High' },
  { value: 'price-high', label: 'Price: High to Low' },
  { value: 'rating', label: 'Rating' }
]

export default function MobileDestinationsPage() {
  const [destinations, setDestinations] = useState<Destination[]>([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [sortBy, setSortBy] = useState('trending')
  const [showFilters, setShowFilters] = useState(false)

  useEffect(() => {
    fetchDestinations()
  }, [searchQuery, selectedCategory, sortBy])

  const fetchDestinations = async () => {
    try {
      setLoading(true)
      const params = new URLSearchParams({
        limit: '20',
        search: searchQuery,
        ...(selectedCategory !== 'all' && { category: selectedCategory }),
        ...(sortBy === 'trending' && { trending: 'true' }),
        ...(sortBy === 'popular' && { popular: 'true' })
      })

      const response = await fetch(`/api/destinations?${params}`)
      if (response.ok) {
        const data = await response.json()
        setDestinations(data.destinations || [])
      }
    } catch (error) {
      console.error('Failed to fetch destinations:', error)
    } finally {
      setLoading(false)
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'beach': return { icon: '🏖️', color: 'text-blue-500' }
      case 'mountain': return { icon: '⛰️', color: 'text-green-500' }
      case 'heritage': return { icon: '🏛️', color: 'text-orange-500' }
      case 'adventure': return { icon: '🎯', color: 'text-purple-500' }
      case 'spiritual': return { icon: '🕉️', color: 'text-yellow-500' }
      default: return { icon: '📍', color: 'text-gray-500' }
    }
  }

  const formatBudget = (budget?: string) => {
    if (!budget) return 'Price varies'
    return budget
  }

  if (loading && destinations.length === 0) {
    return (
      <MobileLayout title="Explore Destinations">
        <div className="p-4 space-y-4">
          <div className="space-y-3">
            {Array.from({ length: 6 }).map((_, i) => (
              <Card key={i}>
                <CardContent className="p-4">
                  <div className="flex gap-3">
                    <Skeleton className="w-16 h-16 rounded-lg" />
                    <div className="flex-1 space-y-2">
                      <Skeleton className="h-5 w-3/4" />
                      <Skeleton className="h-4 w-1/2" />
                      <Skeleton className="h-4 w-full" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </MobileLayout>
    )
  }

  return (
    <MobileLayout title="Explore Destinations">
      <div className="p-4 space-y-4">
        {/* Search and Filters */}
        <div className="space-y-3">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
            <Input
              placeholder="Search destinations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 h-12 text-base"
            />
          </div>

          {/* Filter Pills */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            <Select value={selectedCategory} onValueChange={setSelectedCategory}>
              <SelectTrigger className="w-32">
                <SelectValue placeholder="Category" />
              </SelectTrigger>
              <SelectContent>
                {categories.map((category) => (
                  <SelectItem key={category.value} value={category.value}>
                    {category.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Select value={sortBy} onValueChange={setSortBy}>
              <SelectTrigger className="w-36">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                {sortByOptions.map((option) => (
                  <SelectItem key={option.value} value={option.value}>
                    {option.label}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>

            <Button
              variant="outline"
              size="sm"
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2"
            >
              <SlidersHorizontal className="h-4 w-4" />
              Filters
            </Button>
          </div>
        </div>

        {/* Results Count */}
        <div className="flex items-center justify-between">
          <p className="text-sm text-muted-foreground">
            {destinations.length} destinations found
          </p>
          {searchQuery && (
            <Button variant="ghost" size="sm" onClick={() => setSearchQuery('')}>
              Clear
            </Button>
          )}
        </div>

        {/* Destinations List */}
        {destinations.length === 0 ? (
          <div className="text-center py-12">
            <MapPin className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No destinations found</h3>
            <p className="text-muted-foreground">Try adjusting your search or filters</p>
          </div>
        ) : (
          <div className="space-y-4">
            {destinations.map((destination) => {
              const { icon, color } = getCategoryIcon(destination.category)
              return (
                <Card key={destination.id} className="hover:shadow-md transition-shadow">
                  <CardContent className="p-4">
                    <div className="flex gap-4">
                      {/* Destination Image/Icon */}
                      <div className="w-20 h-20 bg-gradient-to-br from-primary/20 to-primary/5 rounded-xl flex items-center justify-center flex-shrink-0">
                        <span className="text-2xl">{icon}</span>
                      </div>

                      {/* Destination Info */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between mb-2">
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-lg truncate">{destination.name}</h3>
                            <p className="text-sm text-muted-foreground flex items-center gap-1">
                              <MapPin className="h-3 w-3" />
                              {destination.city && `${destination.city}, `}{destination.country}
                            </p>
                          </div>
                          <Button variant="ghost" size="sm" className="h-8 w-8 p-0">
                            <Heart className="h-4 w-4" />
                          </Button>
                        </div>

                        <p className="text-sm text-muted-foreground line-clamp-2 mb-3">
                          {destination.description}
                        </p>

                        {/* Tags and Badges */}
                        <div className="flex flex-wrap gap-2 mb-3">
                          {destination.isTrending && (
                            <Badge variant="secondary" className="text-xs">
                              <TrendingUp className="h-3 w-3 mr-1" />
                              Trending
                            </Badge>
                          )}
                          {destination.isPopular && (
                            <Badge className="text-xs">
                              <Star className="h-3 w-3 mr-1" />
                              Popular
                            </Badge>
                          )}
                          <Badge variant="outline" className={`text-xs ${color}`}>
                            {destination.category}
                          </Badge>
                        </div>

                        {/* Quick Info */}
                        <div className="grid grid-cols-2 gap-2 text-xs">
                          {destination.averageBudget && (
                            <div className="flex items-center gap-1">
                              <DollarSign className="h-3 w-3 text-muted-foreground" />
                              <span>{formatBudget(destination.averageBudget)}</span>
                            </div>
                          )}
                          {destination.averageStay && (
                            <div className="flex items-center gap-1">
                              <Calendar className="h-3 w-3 text-muted-foreground" />
                              <span>{destination.averageStay}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Action Button */}
                    <div className="mt-4 pt-3 border-t">
                      <Button className="w-full" size="sm">
                        Explore Destination
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        )}

        {/* Load More */}
        {destinations.length > 0 && destinations.length % 20 === 0 && (
          <div className="text-center pt-4">
            <Button variant="outline" size="sm">
              Load More
            </Button>
          </div>
        )}
      </div>
    </MobileLayout>
  )
}