import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const search = searchParams.get('search')
    const category = searchParams.get('category')
    const pricingType = searchParams.get('pricingType')
    const sortBy = searchParams.get('sortBy') || 'featured'
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')

    // Build where clause
    const where: any = {
      isActive: true
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { description: { contains: search, mode: 'insensitive' } },
        { location: { contains: search, mode: 'insensitive' } },
        { city: { contains: search, mode: 'insensitive' } },
        { country: { contains: search, mode: 'insensitive' } }
      ]
    }

    if (category && category !== 'all') {
      where.category = category
    }

    if (pricingType && pricingType !== 'all') {
      where.pricingType = pricingType
    }

    // Build order by clause
    let orderBy: any = {}
    switch (sortBy) {
      case 'price-low':
        orderBy = { price: 'asc' }
        break
      case 'price-high':
        orderBy = { price: 'desc' }
        break
      case 'rating':
        orderBy = { rating: 'desc' }
        break
      case 'reviews':
        orderBy = { totalReviews: 'desc' }
        break
      case 'featured':
      default:
        orderBy = [
          { isFeatured: 'desc' },
          { rating: 'desc' },
          { totalReviews: 'desc' }
        ]
    }

    // Get listings
    const listings = await db.listing.findMany({
      where,
      orderBy,
      take: limit,
      skip: offset,
      include: {
        partner: {
          select: {
            id: true,
            businessName: true,
            businessType: true,
            rating: true,
            totalReviews: true
          }
        },
        pricingOptions: {
          where: { isActive: true },
          select: {
            id: true,
            name: true,
            description: true,
            price: true,
            maxGuests: true,
            amenities: true
          }
        }
      }
    })

    // Get total count
    const total = await db.listing.count({ where })

    // Parse JSON fields and format
    const formattedListings = listings.map(listing => ({
      ...listing,
      images: listing.images ? JSON.parse(listing.images) : [],
      amenities: listing.amenities ? JSON.parse(listing.amenities) : [],
      safetyFeatures: listing.safetyFeatures ? JSON.parse(listing.safetyFeatures) : [],
      accessibility: listing.accessibility ? JSON.parse(listing.accessibility) : [],
      pricingOptions: listing.pricingOptions.map(option => ({
        ...option,
        amenities: option.amenities ? JSON.parse(option.amenities) : []
      }))
    }))

    return NextResponse.json({
      listings: formattedListings,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total
      }
    })

  } catch (error) {
    console.error('Listings fetch error:', error)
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
      partnerId,
      title,
      description,
      category,
      subCategory,
      location,
      city,
      state,
      country,
      latitude,
      longitude,
      images,
      amenities,
      price,
      currency,
      pricingType,
      maxGuests,
      checkInTime,
      checkOutTime,
      cancellationPolicy,
      houseRules,
      safetyFeatures,
      accessibility,
      minBookingDays,
      maxBookingDays
    } = body

    // Verify partner exists
    const partner = await db.partner.findUnique({
      where: { id: partnerId }
    })

    if (!partner) {
      return NextResponse.json(
        { error: 'Partner not found' },
        { status: 404 }
      )
    }

    // Create listing
    const listing = await db.listing.create({
      data: {
        partnerId,
        title,
        description,
        category,
        subCategory,
        location,
        city,
        state,
        country,
        latitude,
        longitude,
        images: images ? JSON.stringify(images) : null,
        amenities: amenities ? JSON.stringify(amenities) : null,
        price,
        currency: currency || 'INR',
        pricingType,
        maxGuests,
        checkInTime,
        checkOutTime,
        cancellationPolicy,
        houseRules,
        safetyFeatures: safetyFeatures ? JSON.stringify(safetyFeatures) : null,
        accessibility: accessibility ? JSON.stringify(accessibility) : null,
        minBookingDays: minBookingDays || 1,
        maxBookingDays
      },
      include: {
        partner: {
          select: {
            businessName: true,
            businessType: true,
            rating: true
          }
        }
      }
    })

    return NextResponse.json({
      message: 'Listing created successfully',
      listing: {
        ...listing,
        images: listing.images ? JSON.parse(listing.images) : [],
        amenities: listing.amenities ? JSON.parse(listing.amenities) : []
      }
    })

  } catch (error) {
    console.error('Listing creation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}