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

    // Get user wallet balance
    const user = await db.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        walletBalance: true,
        totalSpent: true
      }
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Get wallet transactions
    const transactions = await db.walletTransaction.findMany({
      where: { userId },
      orderBy: { createdAt: 'desc' },
      take: 50
    })

    return NextResponse.json({
      wallet: {
        balance: user.walletBalance,
        totalSpent: user.totalSpent
      },
      transactions
    })

  } catch (error) {
    console.error('Wallet fetch error:', error)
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
      amount,
      description,
      category,
      referenceId
    } = body

    if (!userId || !type || !amount || !description) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Get current user
    const user = await db.user.findUnique({
      where: { id: userId }
    })

    if (!user) {
      return NextResponse.json(
        { error: 'User not found' },
        { status: 404 }
      )
    }

    // Calculate new balance
    let newBalance = user.walletBalance
    if (type === 'debit') {
      if (user.walletBalance < amount) {
        return NextResponse.json(
          { error: 'Insufficient wallet balance' },
          { status: 400 }
        )
      }
      newBalance -= amount
    } else if (type === 'credit') {
      newBalance += amount
    } else {
      return NextResponse.json(
        { error: 'Invalid transaction type' },
        { status: 400 }
      )
    }

    // Create transaction
    const transaction = await db.walletTransaction.create({
      data: {
        userId,
        type,
        amount,
        currency: 'INR',
        description,
        category: category || 'other',
        referenceId,
        balance: newBalance
      }
    })

    // Update user wallet balance
    await db.user.update({
      where: { id: userId },
      data: {
        walletBalance: newBalance,
        ...(type === 'debit' && {
          totalSpent: user.totalSpent + amount
        })
      }
    })

    // Create notification for wallet transactions
    if (type === 'credit') {
      await db.notification.create({
        data: {
          userId,
          type: 'payment',
          title: 'Wallet Credited',
          message: `Your wallet has been credited with ₹${amount.toLocaleString('en-IN')}. ${description}`,
          isRead: false,
          isPush: true
        }
      })
    }

    return NextResponse.json({
      message: 'Transaction completed successfully',
      transaction,
      newBalance
    })

  } catch (error) {
    console.error('Wallet transaction error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}