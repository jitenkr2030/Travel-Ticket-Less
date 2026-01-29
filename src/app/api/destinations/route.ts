import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')
    const category = searchParams.get('category')
    const country = searchParams.get('country')
    const isTrending = searchParams.get('trending') === 'true'
    const isPopular = searchParams.get('popular') === 'true'
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')

    // Build where clause
    const where: any = {
      isActive: true
    }

    if (search) {
      where.OR = [
        { name: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { country: { contains: search, mode: 'insensitive' } },
        { state: { contains: search, mode: 'insensitive' } },
        { city: { contains: search, mode: 'insensitive' } }
      ]
    }

    if (category) {
      where.category = category
    }

    if (country) {
      where.country = { contains: country, mode: 'insensitive' }
    }

    if (isTrending) {
      where.isTrending = true
    }

    if (isPopular) {
      where.isPopular = true
    }

    // Get destinations
    const destinations = await db.destination.findMany({
      where,
      orderBy: [
        { featuredRank: 'asc' },
        { isTrending: 'desc' },
        { isPopular: 'desc' },
        { createdAt: 'desc' }
      ],
      take: limit,
      skip: offset,
      select: {
        id: true,
        name: true,
        description: true,
        country: true,
        state: true,
        city: true,
        category: true,
        bestTimeToVisit: true,
        averageStay: true,
        averageBudget: true,
        images: true,
        isTrending: true,
        isPopular: true,
        featuredRank: true,
        createdAt: true,
      }
    })

    // Get total count for pagination
    const total = await db.destination.count({ where })

    // Parse JSON fields
    const formattedDestinations = destinations.map(dest => ({
      ...dest,
      images: dest.images ? JSON.parse(dest.images) : [],
    }))

    return NextResponse.json({
      destinations: formattedDestinations,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total
      }
    })

  } catch (error) {
    console.error('Destinations fetch error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const {
      name,
      description,
      country,
      state,
      city,
      category,
      bestTimeToVisit,
      averageStay,
      averageBudget,
      images,
      attractions,
      activities,
      climate,
      culture,
      cuisine,
      transportation,
      accommodation,
      tips,
      latitude,
      longitude,
      searchTags
    } = body

    const destination = await db.destination.create({
      data: {
        name,
        description,
        country,
        state,
        city,
        category,
        bestTimeToVisit,
        averageStay,
        averageBudget,
        images: images ? JSON.stringify(images) : null,
        attractions: attractions ? JSON.stringify(attractions) : null,
        activities: activities ? JSON.stringify(activities) : null,
        climate,
        culture,
        cuisine,
        transportation,
        accommodation,
        tips,
        latitude,
        longitude,
        searchTags: searchTags ? JSON.stringify(searchTags) : null,
      }
    })

    return NextResponse.json({
      message: 'Destination created successfully',
      destination
    })

  } catch (error) {
    console.error('Destination creation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}