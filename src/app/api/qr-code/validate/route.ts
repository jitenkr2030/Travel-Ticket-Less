import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { qrData, partnerId } = body

    // Parse QR data
    let parsedQrData
    try {
      parsedQrData = JSON.parse(qrData)
    } catch (error) {
      return NextResponse.json(
        { error: 'Invalid QR code format' },
        { status: 400 }
      )
    }

    const { bookingId, bookingNumber, userId } = parsedQrData

    // Verify booking exists
    const booking = await db.booking.findFirst({
      where: {
        id: bookingId,
        bookingNumber: bookingNumber,
        userId: userId,
        status: 'confirmed'
      },
      include: {
        bookingItems: {
          include: {
            listing: true
          }
        },
        user: {
          select: {
            name: true,
            email: true,
            phone: true
          }
        }
      }
    })

    if (!booking) {
      return NextResponse.json(
        { error: 'Invalid booking or booking not confirmed' },
        { status: 404 }
      )
    }

    // Check if QR code is expired
    if (booking.qrCodeExpiry && new Date() > booking.qrCodeExpiry) {
      return NextResponse.json(
        { error: 'QR code has expired' },
        { status: 410 }
      )
    }

    // Check if QR code has already been used
    if (booking.isQrCodeUsed) {
      return NextResponse.json(
        { error: 'QR code has already been used' },
        { status: 410 }
      )
    }

    // Verify partner owns the listings in this booking
    const partnerListings = booking.bookingItems.filter(
      item => item.listing.partnerId === partnerId
    )

    if (partnerListings.length === 0) {
      return NextResponse.json(
        { error: 'This booking is not for your services' },
        { status: 403 }
      )
    }

    // Return booking details for verification
    return NextResponse.json({
      valid: true,
      booking: {
        id: booking.id,
        bookingNumber: booking.bookingNumber,
        user: booking.user,
        totalAmount: booking.finalAmount,
        currency: booking.currency,
        checkInDate: booking.checkInDate,
        checkOutDate: booking.checkOutDate,
        numberOfGuests: booking.numberOfGuests,
        services: partnerListings.map(item => ({
          listingId: item.listingId,
          listingName: item.listing.title,
          serviceDate: item.serviceDate,
          quantity: item.quantity,
          unitPrice: item.unitPrice,
          totalPrice: item.totalPrice
        }))
      }
    })

  } catch (error) {
    console.error('QR code validation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { bookingId, partnerId, action = 'check-in' } = body

    // Verify booking and partner
    const booking = await db.booking.findFirst({
      where: {
        id: bookingId,
        status: 'confirmed'
      },
      include: {
        bookingItems: {
          include: {
            listing: true
          }
        }
      }
    })

    if (!booking) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      )
    }

    // Verify partner owns the listings
    const partnerListings = booking.bookingItems.filter(
      item => item.listing.partnerId === partnerId
    )

    if (partnerListings.length === 0) {
      return NextResponse.json(
        { error: 'Unauthorized: This booking is not for your services' },
        { status: 403 }
      )
    }

    // Mark QR code as used (for single-use scenarios)
    // or create a usage log for multiple services
    if (action === 'check-in') {
      await db.booking.update({
        where: { id: bookingId },
        data: {
          isQrCodeUsed: true
        }
      })
    }

    // Create notification for user
    await db.notification.create({
      data: {
        userId: booking.userId,
        bookingId: booking.id,
        type: 'booking',
        title: `Check-in Successful`,
        message: `You have successfully checked in for ${partnerListings[0]?.listing.title || 'your booking'}`,
        isRead: false,
        isPush: true,
        isEmail: true
      }
    })

    return NextResponse.json({
      message: 'Check-in successful',
      bookingId: booking.id,
      action: action,
      timestamp: new Date().toISOString()
    })

  } catch (error) {
    console.error('QR code check-in error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}