import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    const listing = await db.listing.findUnique({
      where: { 
        id,
        isActive: true 
      },
      include: {
        partner: {
          select: {
            id: true,
            businessName: true,
            businessType: true,
            rating: true,
            totalReviews: true,
            isVerified: true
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
            amenities: true,
            isActive: true
          }
        },
        availability: {
          take: 30,
          where: {
            date: {
              gte: new Date()
            }
          },
          orderBy: {
            date: 'asc'
          }
        }
      }
    })

    if (!listing) {
      return NextResponse.json(
        { error: 'Listing not found' },
        { status: 404 }
      )
    }

    // Parse JSON fields
    const formattedListing = {
      ...listing,
      images: listing.images ? JSON.parse(listing.images) : [],
      amenities: listing.amenities ? JSON.parse(listing.amenities) : [],
      safetyFeatures: listing.safetyFeatures ? JSON.parse(listing.safetyFeatures) : [],
      accessibility: listing.accessibility ? JSON.parse(listing.accessibility) : [],
      pricingOptions: listing.pricingOptions.map(option => ({
        ...option,
        amenities: option.amenities ? JSON.parse(option.amenities) : []
      }))
    }

    return NextResponse.json({
      listing: formattedListing
    })

  } catch (error) {
    console.error('Listing fetch error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params
    const body = await request.json()
    const {
      title,
      description,
      price,
      maxGuests,
      checkInTime,
      checkOutTime,
      cancellationPolicy,
      houseRules,
      amenities,
      safetyFeatures,
      accessibility,
      images
    } = body

    // Verify listing exists
    const existingListing = await db.listing.findUnique({
      where: { id }
    })

    if (!existingListing) {
      return NextResponse.json(
        { error: 'Listing not found' },
        { status: 404 }
      )
    }

    // Update listing
    const updatedListing = await db.listing.update({
      where: { id },
      data: {
        ...(title && { title }),
        ...(description && { description }),
        ...(price && { price }),
        ...(maxGuests && { maxGuests }),
        ...(checkInTime && { checkInTime }),
        ...(checkOutTime && { checkOutTime }),
        ...(cancellationPolicy && { cancellationPolicy }),
        ...(houseRules && { houseRules }),
        ...(amenities && { amenities: JSON.stringify(amenities) }),
        ...(safetyFeatures && { safetyFeatures: JSON.stringify(safetyFeatures) }),
        ...(accessibility && { accessibility: JSON.stringify(accessibility) }),
        ...(images && { images: JSON.stringify(images) })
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
      message: 'Listing updated successfully',
      listing: {
        ...updatedListing,
        images: updatedListing.images ? JSON.parse(updatedListing.images) : [],
        amenities: updatedListing.amenities ? JSON.parse(updatedListing.amenities) : []
      }
    })

  } catch (error) {
    console.error('Listing update error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params

    // Soft delete by setting isActive to false
    await db.listing.update({
      where: { id },
      data: { isActive: false }
    })

    return NextResponse.json({
      message: 'Listing deleted successfully'
    })

  } catch (error) {
    console.error('Listing deletion error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}