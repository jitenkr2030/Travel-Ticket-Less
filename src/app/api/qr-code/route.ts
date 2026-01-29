import { NextRequest, NextResponse } from 'next/server'
import QRCode from 'qrcode'
import { db } from '@/lib/db'
import { v4 as uuidv4 } from 'uuid'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { bookingId, userId } = body

    // Verify booking exists and belongs to user
    const booking = await db.booking.findFirst({
      where: {
        id: bookingId,
        userId: userId,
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
        { error: 'Booking not found or not confirmed' },
        { status: 404 }
      )
    }

    // Generate unique QR code data
    const qrData = {
      bookingId: booking.id,
      bookingNumber: booking.bookingNumber,
      userId: booking.userId,
      timestamp: new Date().toISOString(),
      services: booking.bookingItems.map(item => ({
        listingId: item.listingId,
        listingName: item.listing.title,
        serviceDate: item.serviceDate,
        quantity: item.quantity
      }))
    }

    // Generate QR code
    const qrCodeDataUrl = await QRCode.toDataURL(JSON.stringify(qrData), {
      width: 300,
      margin: 2,
      color: {
        dark: '#000000',
        light: '#FFFFFF'
      }
    })

    // Update booking with QR code
    const qrCodeExpiry = new Date()
    qrCodeExpiry.setDate(qrCodeExpiry.getDate() + 7) // Valid for 7 days

    await db.booking.update({
      where: { id: bookingId },
      data: {
        qrCode: qrDataDataUrl,
        qrCodeExpiry: qrCodeExpiry
      }
    })

    return NextResponse.json({
      message: 'QR code generated successfully',
      qrCode: qrCodeDataUrl,
      qrCodeExpiry: qrCodeExpiry,
      bookingDetails: {
        bookingNumber: booking.bookingNumber,
        destination: booking.bookingItems[0]?.listing?.location || 'Multiple Locations',
        totalAmount: booking.finalAmount,
        currency: booking.currency,
        checkInDate: booking.checkInDate,
        checkOutDate: booking.checkOutDate,
        numberOfGuests: booking.numberOfGuests
      }
    })

  } catch (error) {
    console.error('QR code generation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const bookingId = searchParams.get('bookingId')
    const userId = searchParams.get('userId')

    if (!bookingId || !userId) {
      return NextResponse.json(
        { error: 'Booking ID and User ID are required' },
        { status: 400 }
      )
    }

    // Get existing QR code
    const booking = await db.booking.findFirst({
      where: {
        id: bookingId,
        userId: userId
      },
      select: {
        qrCode: true,
        qrCodeExpiry: true,
        isQrCodeUsed: true,
        bookingNumber: true,
        status: true
      }
    })

    if (!booking) {
      return NextResponse.json(
        { error: 'Booking not found' },
        { status: 404 }
      )
    }

    // Check if QR code is still valid
    if (booking.qrCodeExpiry && new Date() > booking.qrCodeExpiry) {
      return NextResponse.json(
        { error: 'QR code has expired' },
        { status: 410 }
      )
    }

    if (booking.isQrCodeUsed) {
      return NextResponse.json(
        { error: 'QR code has already been used' },
        { status: 410 }
      )
    }

    return NextResponse.json({
      qrCode: booking.qrCode,
      qrCodeExpiry: booking.qrCodeExpiry,
      isUsed: booking.isQrCodeUsed,
      bookingNumber: booking.bookingNumber,
      status: booking.status
    })

  } catch (error) {
    console.error('QR code retrieval error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}