'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Badge } from '@/components/ui/badge'
import { MapPin, Search, Calendar, Users, Smartphone, QrCode, Plane, Hotel, Car, Camera } from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import { NotificationBell } from '@/components/notifications/NotificationSystem'

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const { user, logout, loading } = useAuth()

  const categories = [
    { id: 'all', name: 'All', icon: MapPin },
    { id: 'destinations', name: 'Destinations', icon: MapPin },
    { id: 'hotels', name: 'Hotels', icon: Hotel },
    { id: 'transport', name: 'Transport', icon: Car },
    { id: 'activities', name: 'Activities', icon: Camera },
  ]

  const featuredDestinations = [
    { id: 1, name: 'Goa', type: 'Beach', price: '₹8,999', rating: 4.8, image: '/goa.jpg' },
    { id: 2, name: 'Kerala', type: 'Backwaters', price: '₹12,999', rating: 4.9, image: '/kerala.jpg' },
    { id: 3, name: 'Rajasthan', type: 'Heritage', price: '₹15,999', rating: 4.7, image: '/rajasthan.jpg' },
    { id: 4, name: 'Himalayas', type: 'Adventure', price: '₹18,999', rating: 4.9, image: '/himalayas.jpg' },
  ]

  const features = [
    {
      icon: QrCode,
      title: '100% Ticket-less',
      description: 'Travel with just QR codes - no paper tickets needed'
    },
    {
      icon: Smartphone,
      title: 'Mobile First',
      description: 'Complete travel management in your pocket'
    },
    {
      icon: Calendar,
      title: 'Smart Planning',
      description: 'AI-powered trip planning and itinerary management'
    },
    {
      icon: Users,
      title: 'Group Travel',
      description: 'Easy group booking and expense splitting'
    }
  ]

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 items-center justify-between px-4">
          <div className="flex items-center space-x-2">
            <Plane className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">TravelTicketLess</span>
          </div>
          <nav className="hidden md:flex items-center space-x-6">
            <Link href="/destinations" className="text-sm font-medium hover:text-primary">
              Destinations
            </Link>
            <Link href="/listings" className="text-sm font-medium hover:text-primary">
              Bookings
            </Link>
            <Link href="/trip-planner" className="text-sm font-medium hover:text-primary">
              Trip Planner
            </Link>
            {user && (
              <Link href="/wallet" className="text-sm font-medium hover:text-primary">
                My Wallet
              </Link>
            )}
            <Link href="#features" className="text-sm font-medium hover:text-primary">
              Features
            </Link>
            <Link href="#partners" className="text-sm font-medium hover:text-primary">
              Partners
            </Link>
            <Link href="/partner/login" className="text-sm font-medium hover:text-primary">
              Partner Portal
            </Link>
            <Link href="/admin/login" className="text-sm font-medium hover:text-primary">
              Admin
            </Link>
          </nav>
          <div className="flex items-center space-x-4">
            {loading ? (
              <div className="h-8 w-20 bg-muted animate-pulse rounded" />
            ) : user ? (
              <>
                <NotificationBell />
                <span className="text-sm">Welcome, {user.name}!</span>
                <Button variant="ghost" size="sm" onClick={logout}>
                  Logout
                </Button>
              </>
            ) : (
              <>
                <Link href="/auth/login">
                  <Button variant="ghost" size="sm">
                    Login
                  </Button>
                </Link>
                <Link href="/auth/register">
                  <Button size="sm">
                    Sign Up
                  </Button>
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative py-20 px-4">
        <div className="container mx-auto text-center">
          <Badge className="mb-4" variant="secondary">
            🌍 Plan. Book. Travel — No Paper. No Hassle.
          </Badge>
          <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
            Travel Without Tickets
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            Discover destinations, book travel services, and manage trips completely ticket-less using QR codes and digital passes.
          </p>
          
          {/* Search Bar */}
          <div className="max-w-2xl mx-auto mb-8">
            <div className="flex gap-2">
              <div className="relative flex-1">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-muted-foreground h-4 w-4" />
                <Input
                  placeholder="Search destinations, hotels, activities..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10 h-12 text-base"
                />
              </div>
              <Button className="h-12 px-6">
                Search
              </Button>
            </div>
          </div>

          {/* Category Pills */}
          <div className="flex flex-wrap justify-center gap-2 mb-12">
            {categories.map((category) => {
              const Icon = category.icon
              return (
                <Button
                  key={category.id}
                  variant={selectedCategory === category.id ? "default" : "outline"}
                  size="sm"
                  onClick={() => setSelectedCategory(category.id)}
                  className="flex items-center gap-2"
                >
                  <Icon className="h-4 w-4" />
                  {category.name}
                </Button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section id="destinations" className="py-16 px-4 bg-muted/50">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Trending Destinations</h2>
            <p className="text-muted-foreground">Explore our most popular travel destinations</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredDestinations.map((destination) => (
              <Card key={destination.id} className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer">
                <div className="h-48 bg-gradient-to-br from-primary/20 to-primary/5 flex items-center justify-center">
                  <MapPin className="h-12 w-12 text-primary/50" />
                </div>
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">{destination.name}</CardTitle>
                      <CardDescription>{destination.type}</CardDescription>
                    </div>
                    <Badge variant="secondary">{destination.rating} ⭐</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-primary">{destination.price}</span>
                    <Button size="sm">Explore</Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-16 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Why Choose TravelTicketLess?</h2>
            <p className="text-muted-foreground">Experience the future of travel with our innovative features</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon
              return (
                <Card key={index} className="text-center p-6">
                  <div className="mx-auto mb-4 h-12 w-12 bg-primary/10 rounded-full flex items-center justify-center">
                    <Icon className="h-6 w-6 text-primary" />
                  </div>
                  <CardTitle className="mb-2">{feature.title}</CardTitle>
                  <CardDescription>{feature.description}</CardDescription>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl font-bold mb-4">Ready to Travel Ticket-less?</h2>
          <p className="text-xl mb-8 opacity-90">Join thousands of travelers who've gone paper-free</p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-primary">
              Download App
            </Button>
            <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
              <Link href="/destinations">
                Start Planning
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-muted py-12 px-4 mt-auto">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Plane className="h-6 w-6 text-primary" />
                <span className="font-bold">TravelTicketLess</span>
              </div>
              <p className="text-sm text-muted-foreground">
                Your complete travel companion for ticket-less journeys.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Product</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">Features</Link></li>
                <li><Link href="#" className="hover:text-primary">Mobile App</Link></li>
                <li><Link href="#" className="hover:text-primary">Pricing</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">About</Link></li>
                <li><Link href="#" className="hover:text-primary">Partners</Link></li>
                <li><Link href="#" className="hover:text-primary">Contact</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="#" className="hover:text-primary">Help Center</Link></li>
                <li><Link href="#" className="hover:text-primary">Safety</Link></li>
                <li><Link href="#" className="hover:text-primary">Terms</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 TravelTicketLess. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}