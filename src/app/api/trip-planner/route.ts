import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { destination, startDate, endDate, budget, numberOfPeople, preferences } = body

    // In a real implementation, this would call an AI service
    // For now, we'll create a smart itinerary based on the destination
    
    // Get destination details
    const destinationData = await db.destination.findFirst({
      where: {
        OR: [
          { name: { contains: destination, mode: 'insensitive' } },
          { city: { contains: destination, mode: 'insensitive' } },
          { state: { contains: destination, mode: 'insensitive' } }
        ]
      }
    })

    if (!destinationData) {
      return NextResponse.json(
        { error: 'Destination not found' },
        { status: 404 }
      )
    }

    // Calculate number of days
    const start = new Date(startDate)
    const end = new Date(endDate)
    const days = Math.ceil((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1

    // Generate itinerary based on destination and preferences
    const itinerary = generateItinerary(destinationData, days, budget, preferences)

    return NextResponse.json({
      destination: destinationData,
      itinerary,
      estimatedBudget: calculateEstimatedBudget(itinerary, numberOfPeople),
      bestTimeToVisit: destinationData.bestTimeToVisit,
      tips: destinationData.tips
    })

  } catch (error) {
    console.error('Trip planning error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

function generateItinerary(destination: any, days: number, budget: number, preferences: string[]) {
  const attractions = destination.attractions ? JSON.parse(destination.attractions) : []
  const activities = destination.activities ? JSON.parse(destination.activities) : []
  
  const itinerary = []
  
  // Day 1: Arrival and Orientation
  itinerary.push({
    day: 1,
    title: 'Arrival and City Orientation',
    activities: [
      {
        time: 'Morning',
        title: 'Arrival and Check-in',
        description: `Arrive in ${destination.name}, check into your accommodation and freshen up.`,
        category: 'accommodation',
        estimatedCost: 0
      },
      {
        time: 'Afternoon',
        title: 'City Exploration',
        description: `Get familiar with the local area, visit nearby attractions and get a feel for ${destination.name}.`,
        category: 'sightseeing',
        estimatedCost: 500
      },
      {
        time: 'Evening',
        title: 'Welcome Dinner',
        description: `Enjoy local ${destination.cuisine || 'cuisine'} at a recommended restaurant.`,
        category: 'dining',
        estimatedCost: 800
      }
    ]
  })

  // Middle days: Main attractions and activities
  for (let day = 2; day <= Math.min(days - 1, 4); day++) {
    const dayActivities = []
    
    // Mix of attractions and activities based on preferences
    if (preferences.includes('adventure') && activities.length > 0) {
      dayActivities.push({
        time: 'Morning',
        title: activities[day % activities.length] || 'Adventure Activity',
        description: `Experience the thrill of ${destination.name} with exciting activities.`,
        category: 'adventure',
        estimatedCost: 1500
      })
    }

    if (attractions.length > day - 2) {
      dayActivities.push({
        time: 'Afternoon',
        title: attractions[day - 2] || 'Local Sightseeing',
        description: `Visit one of ${destination.name}'s most famous attractions.`,
        category: 'sightseeing',
        estimatedCost: 600
      })
    }

    dayActivities.push({
      time: 'Evening',
      title: 'Cultural Experience',
      description: `Immerse yourself in local ${destination.culture || 'culture'} and traditions.`,
      category: 'cultural',
      estimatedCost: 700
    })

    itinerary.push({
      day,
      title: `Day ${day}: Exploration`,
      activities: dayActivities
    })
  }

  // Last day: Departure
  if (days > 1) {
    itinerary.push({
      day: days,
      title: 'Departure Day',
      activities: [
        {
          time: 'Morning',
          title: 'Last Minute Shopping',
          description: 'Pick up souvenirs and local specialties before departure.',
          category: 'shopping',
          estimatedCost: 1000
        },
        {
          time: 'Afternoon',
          title: 'Departure',
          description: `Check out and head to the airport/station for your journey back.`,
          category: 'transport',
          estimatedCost: 0
        }
      ]
    })
  }

  return itinerary
}

function calculateEstimatedBudget(itinerary: any[], numberOfPeople: number) {
  const dailyAccommodation = 2000 // Average accommodation cost per night
  const totalDays = itinerary.length
  
  let activitiesCost = 0
  itinerary.forEach(day => {
    day.activities.forEach((activity: any) => {
      activitiesCost += activity.estimatedCost || 0
    })
  })

  const accommodationCost = dailyAccommodation * totalDays
  const totalCost = (activitiesCost + accommodationCost) * numberOfPeople

  return {
    accommodation: accommodationCost * numberOfPeople,
    activities: activitiesCost * numberOfPeople,
    total: totalCost,
    perPerson: totalCost / numberOfPeople
  }
}