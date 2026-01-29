'use client'

import { useState } from 'react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Textarea } from '@/components/ui/textarea'
import { 
  Calendar, 
  MapPin, 
  Users, 
  DollarSign, 
  Clock,
  Star,
  Heart,
  Sparkles,
  Plane,
  Hotel,
  Camera,
  Utensils,
  ShoppingBag,
  Info
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'

interface PlannedDay {
  day: number
  title: string
  activities: {
    time: string
    title: string
    description: string
    category: string
    estimatedCost: number
  }[]
}

interface TripPlan {
  destination: any
  itinerary: PlannedDay[]
  estimatedBudget: {
    accommodation: number
    activities: number
    total: number
    perPerson: number
  }
  bestTimeToVisit?: string
  tips?: string
}

export default function TripPlannerPage() {
  const { user } = useAuth()
  const [formData, setFormData] = useState({
    destination: '',
    startDate: '',
    endDate: '',
    budget: '',
    numberOfPeople: '2',
    preferences: [] as string[]
  })
  const [tripPlan, setTripPlan] = useState<TripPlan | null>(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const preferenceOptions = [
    { id: 'adventure', label: 'Adventure', icon: Camera },
    { id: 'relaxation', label: 'Relaxation', icon: Heart },
    { id: 'culture', label: 'Culture', icon: Star },
    { id: 'food', label: 'Food & Dining', icon: Utensils },
    { id: 'shopping', label: 'Shopping', icon: ShoppingBag },
    { id: 'nature', label: 'Nature', icon: MapPin },
  ]

  const handlePreferenceToggle = (preference: string) => {
    setFormData(prev => ({
      ...prev,
      preferences: prev.preferences.includes(preference)
        ? prev.preferences.filter(p => p !== preference)
        : [...prev.preferences, preference]
    }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError('')

    if (!user) {
      setError('Please login to plan your trip')
      return
    }

    setLoading(true)

    try {
      const response = await fetch('/api/trip-planner', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          destination: formData.destination,
          startDate: formData.startDate,
          endDate: formData.endDate,
          budget: parseFloat(formData.budget),
          numberOfPeople: parseInt(formData.numberOfPeople),
          preferences: formData.preferences
        }),
      })

      if (!response.ok) {
        const error = await response.json()
        throw new Error(error.error || 'Failed to plan trip')
      }

      const data = await response.json()
      setTripPlan(data)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Failed to plan trip')
    } finally {
      setLoading(false)
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'accommodation': return Hotel
      case 'adventure': return Camera
      case 'dining': return Utensils
      case 'shopping': return ShoppingBag
      case 'transport': return Plane
      case 'sightseeing': return MapPin
      case 'cultural': return Star
      default: return Info
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <Sparkles className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-4">AI Trip Planner</h1>
            <p className="text-muted-foreground">
              Let our AI create the perfect itinerary based on your preferences
            </p>
          </div>

          {!tripPlan ? (
            /* Planning Form */
            <Card>
              <CardHeader>
                <CardTitle>Plan Your Dream Trip</CardTitle>
                <CardDescription>
                  Tell us about your travel plans and we'll create a personalized itinerary
                </CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="destination">Destination</Label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="destination"
                          placeholder="Where do you want to go?"
                          value={formData.destination}
                          onChange={(e) => setFormData(prev => ({ ...prev, destination: e.target.value }))}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="budget">Budget per Person</Label>
                      <div className="relative">
                        <DollarSign className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="budget"
                          type="number"
                          placeholder="50000"
                          value={formData.budget}
                          onChange={(e) => setFormData(prev => ({ ...prev, budget: e.target.value }))}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="startDate">Start Date</Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="startDate"
                          type="date"
                          value={formData.startDate}
                          onChange={(e) => setFormData(prev => ({ ...prev, startDate: e.target.value }))}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="endDate">End Date</Label>
                      <div className="relative">
                        <Calendar className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="endDate"
                          type="date"
                          value={formData.endDate}
                          onChange={(e) => setFormData(prev => ({ ...prev, endDate: e.target.value }))}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="numberOfPeople">Number of Travelers</Label>
                      <div className="relative">
                        <Users className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                        <Input
                          id="numberOfPeople"
                          type="number"
                          min="1"
                          max="20"
                          value={formData.numberOfPeople}
                          onChange={(e) => setFormData(prev => ({ ...prev, numberOfPeople: e.target.value }))}
                          className="pl-10"
                          required
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-3">
                    <Label>Travel Preferences</Label>
                    <div className="flex flex-wrap gap-2">
                      {preferenceOptions.map((option) => {
                        const Icon = option.icon
                        return (
                          <Button
                            key={option.id}
                            type="button"
                            variant={formData.preferences.includes(option.id) ? "default" : "outline"}
                            size="sm"
                            onClick={() => handlePreferenceToggle(option.id)}
                            className="flex items-center gap-2"
                          >
                            <Icon className="h-4 w-4" />
                            {option.label}
                          </Button>
                        )
                      })}
                    </div>
                  </div>

                  {error && (
                    <Alert variant="destructive">
                      <AlertDescription>{error}</AlertDescription>
                    </Alert>
                  )}

                  <Button
                    type="submit"
                    className="w-full"
                    disabled={loading}
                  >
                    {loading ? 'Planning Your Trip...' : 'Create My Itinerary'}
                  </Button>
                </form>
              </CardContent>
            </Card>
          ) : (
            /* Trip Plan Results */
            <div className="space-y-6">
              {/* Trip Overview */}
              <Card>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <MapPin className="h-5 w-5" />
                        {tripPlan.destination.name}
                      </CardTitle>
                      <CardDescription>
                        {tripPlan.itinerary.length} days • {formData.numberOfPeople} travelers
                      </CardDescription>
                    </div>
                    <Button
                      variant="outline"
                      onClick={() => setTripPlan(null)}
                    >
                      Plan Another Trip
                    </Button>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                      <div className="text-2xl font-bold text-primary">
                        {formatCurrency(tripPlan.estimatedBudget.total)}
                      </div>
                      <div className="text-sm text-muted-foreground">Total Cost</div>
                    </div>
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                      <div className="text-2xl font-bold text-primary">
                        {formatCurrency(tripPlan.estimatedBudget.perPerson)}
                      </div>
                      <div className="text-sm text-muted-foreground">Per Person</div>
                    </div>
                    <div className="text-center p-4 bg-muted/50 rounded-lg">
                      <div className="text-2xl font-bold text-primary">
                        {tripPlan.itinerary.length}
                      </div>
                      <div className="text-sm text-muted-foreground">Days</div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              {/* Itinerary */}
              <div className="space-y-4">
                <h2 className="text-2xl font-bold">Your Itinerary</h2>
                {tripPlan.itinerary.map((day) => (
                  <Card key={day.day}>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <div className="flex items-center justify-center w-8 h-8 bg-primary text-primary-foreground rounded-full text-sm font-bold">
                          {day.day}
                        </div>
                        {day.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {day.activities.map((activity, index) => {
                          const Icon = getCategoryIcon(activity.category)
                          return (
                            <div key={index} className="flex gap-4 p-3 border rounded-lg">
                              <div className="flex-shrink-0">
                                <div className="flex items-center justify-center w-10 h-10 bg-primary/10 rounded-full">
                                  <Icon className="h-5 w-5 text-primary" />
                                </div>
                              </div>
                              <div className="flex-1">
                                <div className="flex items-center gap-2 mb-1">
                                  <span className="font-medium">{activity.title}</span>
                                  <Badge variant="outline" className="text-xs">
                                    <Clock className="h-3 w-3 mr-1" />
                                    {activity.time}
                                  </Badge>
                                </div>
                                <p className="text-sm text-muted-foreground mb-2">
                                  {activity.description}
                                </p>
                                {activity.estimatedCost > 0 && (
                                  <div className="text-sm font-medium text-primary">
                                    {formatCurrency(activity.estimatedCost)}
                                  </div>
                                )}
                              </div>
                            </div>
                          )
                        })}
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Tips and Information */}
              {(tripPlan.bestTimeToVisit || tripPlan.tips) && (
                <Card>
                  <CardHeader>
                    <CardTitle>Travel Tips</CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {tripPlan.bestTimeToVisit && (
                      <div>
                        <h4 className="font-medium mb-2 flex items-center gap-2">
                          <Calendar className="h-4 w-4" />
                          Best Time to Visit
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {tripPlan.bestTimeToVisit}
                        </p>
                      </div>
                    )}
                    {tripPlan.tips && (
                      <div>
                        <h4 className="font-medium mb-2 flex items-center gap-2">
                          <Info className="h-4 w-4" />
                          Local Tips
                        </h4>
                        <p className="text-sm text-muted-foreground">
                          {tripPlan.tips}
                        </p>
                      </div>
                    )}
                  </CardContent>
                </Card>
              )}

              {/* Action Buttons */}
              <div className="flex gap-4">
                <Button className="flex-1">
                  <Heart className="h-4 w-4 mr-2" />
                  Save Itinerary
                </Button>
                <Button variant="outline" className="flex-1">
                  <Plane className="h-4 w-4 mr-2" />
                  Start Booking
                </Button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}