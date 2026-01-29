import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')
    const status = searchParams.get('status')
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')

    // For now, we'll get all bookings (in a real app, you'd get from auth token)
    const bookings = await db.booking.findMany({
      where: {
        ...(userId && { userId }),
        ...(status && { status })
      },
      include: {
        bookingItems: {
          include: {
            listing: {
              select: {
                title: true,
                category: true,
                location: true,
                images: true
              }
            }
          }
        },
        user: {
          select: {
            id: true,
            name: true,
            email: true
          }
        },
        partner: {
          select: {
            id: true,
            businessName: true,
            businessType: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
      skip: offset
    })

    // Parse JSON fields and format
    const formattedBookings = bookings.map(booking => ({
      ...booking,
      bookingItems: booking.bookingItems.map(item => ({
        ...item,
        listing: {
          ...item.listing,
          images: item.listing.images ? JSON.parse(item.listing.images) : []
        }
      }))
    }))

    return NextResponse.json({
      bookings: formattedBookings,
      total: bookings.length
    })

  } catch (error) {
    console.error('Bookings fetch error:', error)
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
      userId,
      listingId,
      pricingOptionId,
      serviceDate,
      quantity,
      numberOfGuests,
      specialRequests
    } = body

    // Get listing details
    const listing = await db.listing.findUnique({
      where: { id: listingId },
      include: { partner: true }
    })

    if (!listing) {
      return NextResponse.json(
        { error: 'Listing not found' },
        { status: 404 }
      )
    }

    // Get pricing option if specified
    let unitPrice = listing.price
    if (pricingOptionId) {
      const pricingOption = await db.pricingOption.findUnique({
        where: { id: pricingOptionId }
      })
      if (pricingOption) {
        unitPrice = pricingOption.price
      }
    }

    // Calculate totals
    const totalPrice = unitPrice * quantity
    const taxAmount = totalPrice * 0.18 // 18% GST
    const finalAmount = totalPrice + taxAmount

    // Generate booking number
    const bookingNumber = 'TT' + Date.now().toString().slice(-8)

    // Create booking
    const booking = await db.booking.create({
      data: {
        userId,
        partnerId: listing.partnerId,
        bookingNumber,
        status: 'pending',
        totalAmount: totalPrice,
        taxAmount,
        finalAmount,
        bookingType: listing.category,
        serviceDate: new Date(serviceDate),
        numberOfGuests,
        specialRequests,
        bookingItems: {
          create: {
            listingId,
            pricingOptionId,
            serviceDate: new Date(serviceDate),
            quantity,
            unitPrice,
            totalPrice
          }
        }
      },
      include: {
        bookingItems: {
          include: {
            listing: true
          }
        },
        partner: true
      }
    })

    // Create notification
    await db.notification.create({
      data: {
        userId,
        bookingId: booking.id,
        type: 'booking',
        title: 'Booking Confirmed',
        message: `Your booking for ${listing.title} has been confirmed!`,
        isRead: false,
        isPush: true,
        isEmail: true
      }
    })

    return NextResponse.json({
      message: 'Booking created successfully',
      booking
    })

  } catch (error) {
    console.error('Booking creation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}