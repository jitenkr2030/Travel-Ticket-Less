import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const userId = searchParams.get('userId')

    if (!userId) {
      return NextResponse.json(
        { error: 'User ID is required' },
        { status: 400 }
      )
    }

    const paymentMethods = await db.paymentMethod.findMany({
      where: { 
        userId,
        isActive: true 
      },
      orderBy: [
        { isDefault: 'desc' },
        { createdAt: 'desc' }
      ]
    })

    return NextResponse.json({
      paymentMethods
    })

  } catch (error) {
    console.error('Payment methods fetch error:', error)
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
      type,
      provider,
      lastFour,
      expiryDate,
      cardNumber,
      cardHolderName,
      upiId,
      bankName,
      accountNumber
    } = body

    if (!userId || !type) {
      return NextResponse.json(
        { error: 'User ID and type are required' },
        { status: 400 }
      )
    }

    // Validate required fields based on type
    if (type === 'card' && (!cardNumber || !cardHolderName || !expiryDate)) {
      return NextResponse.json(
        { error: 'Card number, holder name, and expiry date are required for cards' },
        { status: 400 }
      )
    }

    if (type === 'upi' && !upiId) {
      return NextResponse.json(
        { error: 'UPI ID is required for UPI payments' },
        { status: 400 }
      )
    }

    // If this is the first payment method, make it default
    const existingMethods = await db.paymentMethod.findMany({
      where: { userId }
    })

    const isDefault = existingMethods.length === 0

    // Create payment method
    const paymentMethod = await db.paymentMethod.create({
      data: {
        userId,
        type,
        provider: provider || type,
        lastFour: type === 'card' ? cardNumber.slice(-4) : undefined,
        expiryDate: type === 'card' ? expiryDate : undefined,
        isDefault,
        isActive: true
      }
    })

    // In a real implementation, you would store the full payment details
    // securely with a payment gateway like Stripe or Razorpay
    // and only store references in your database

    return NextResponse.json({
      message: 'Payment method added successfully',
      paymentMethod
    })

  } catch (error) {
    console.error('Payment method creation error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json()
    const { 
      paymentMethodId, 
      userId, 
      action, // 'make_default' or 'delete'
      expiryDate 
    } = body

    if (!paymentMethodId || !userId) {
      return NextResponse.json(
        { error: 'Payment method ID and user ID are required' },
        { status: 400 }
      )
    }

    // Verify payment method belongs to user
    const existingMethod = await db.paymentMethod.findFirst({
      where: {
        id: paymentMethodId,
        userId
      }
    })

    if (!existingMethod) {
      return NextResponse.json(
        { error: 'Payment method not found' },
        { status: 404 }
      )
    }

    if (action === 'make_default') {
      // Remove default from all other methods
      await db.paymentMethod.updateMany({
        where: {
          userId,
          id: { not: paymentMethodId }
        },
        data: { isDefault: false }
      })

      // Set this as default
      await db.paymentMethod.update({
        where: { id: paymentMethodId },
        data: { isDefault: true }
      })

      return NextResponse.json({
        message: 'Payment method set as default'
      })

    } else if (action === 'delete') {
      // Soft delete by setting isActive to false
      await db.paymentMethod.update({
        where: { id: paymentMethodId },
        data: { isActive: false }
      })

      return NextResponse.json({
        message: 'Payment method removed successfully'
      })

    } else if (action === 'update' && expiryDate) {
      await db.paymentMethod.update({
        where: { id: paymentMethodId },
        data: { expiryDate }
      })

      return NextResponse.json({
        message: 'Payment method updated successfully'
      })

    } else {
      return NextResponse.json(
        { error: 'Invalid action' },
        { status: 400 }
      )
    }

  } catch (error) {
    console.error('Payment method update error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}