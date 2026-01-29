import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const bookingId = searchParams.get('bookingId')
    const userId = searchParams.get('userId')
    const status = searchParams.get('status')
    const limit = parseInt(searchParams.get('limit') || '20')
    const offset = parseInt(searchParams.get('offset') || '0')

    const where: any = {}
    
    if (bookingId) where.bookingId = bookingId
    if (userId) where.userId = userId
    if (status) where.status = status

    const payments = await db.payment.findMany({
      where,
      include: {
        booking: {
          select: {
            bookingNumber: true,
            finalAmount: true,
            currency: true
          }
        },
        paymentMethod: {
          select: {
            type: true,
            provider: true,
            lastFour: true
          }
        }
      },
      orderBy: { createdAt: 'desc' },
      take: limit,
      skip: offset
    })

    const total = await db.payment.count({ where })

    return NextResponse.json({
      payments,
      pagination: {
        total,
        limit,
        offset,
        hasMore: offset + limit < total
      }
    })

  } catch (error) {
    console.error('Payments fetch error:', error)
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
      bookingId,
      userId,
      paymentMethodId,
      amount,
      currency = 'INR',
      gateway = 'razorpay',
      paymentType = 'booking'
    } = body

    // Verify booking exists and belongs to user
    const booking = await db.booking.findFirst({
      where: {
        id: bookingId,
        userId: userId,
        status: 'pending'
      }
    })

    if (!booking) {
      return NextResponse.json(
        { error: 'Booking not found or already processed' },
        { status: 404 }
      )
    }

    // Create payment record
    const payment = await db.payment.create({
      data: {
        bookingId,
        userId,
        paymentMethodId,
        amount,
        currency,
        status: 'pending',
        gateway,
        gatewayResponse: JSON.stringify({
          paymentType,
          timestamp: new Date().toISOString(),
          amount,
          currency
        })
      }
    })

    // In a real implementation, you would integrate with a payment gateway here
    // For demo purposes, we'll simulate a successful payment
    
    // Simulate payment processing delay
    await new Promise(resolve => setTimeout(resolve, 2000))

    // Update payment as completed
    const updatedPayment = await db.payment.update({
      where: { id: payment.id },
      data: {
        status: 'completed',
        gatewayTxnId: `txn_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
        gatewayResponse: JSON.stringify({
          ...JSON.parse(payment.gatewayResponse || '{}'),
          status: 'completed',
          processedAt: new Date().toISOString()
        })
      }
    })

    // Update booking status
    await db.booking.update({
      where: { id: bookingId },
      data: {
        status: 'confirmed',
        paymentStatus: 'paid'
      }
    })

    // Create notification
    await db.notification.create({
      data: {
        userId,
        bookingId,
        type: 'payment',
        title: 'Payment Successful',
        message: `Your payment of ${currency} ${amount.toLocaleString('en-IN')} for booking ${booking.bookingNumber} has been processed successfully.`,
        isRead: false,
        isPush: true,
        isEmail: true
      }
    })

    return NextResponse.json({
      message: 'Payment processed successfully',
      payment: updatedPayment,
      booking: {
        id: booking.id,
        bookingNumber: booking.bookingNumber,
        status: 'confirmed',
        paymentStatus: 'paid'
      }
    })

  } catch (error) {
    console.error('Payment processing error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}