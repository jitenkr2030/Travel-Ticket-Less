import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import jwt from 'jsonwebtoken'

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('admin-auth-token')?.value

    if (!token) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret') as {
      username: string
      role: string
    }

    if (decoded.role !== 'admin') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      )
    }

    // Get platform statistics
    const [
      totalUsers,
      totalPartners,
      totalListings,
      totalBookings,
      totalRevenue,
      activeUsers,
      activePartners,
      confirmedBookings
    ] = await Promise.all([
      db.user.count(),
      db.partner.count(),
      db.listing.count(),
      db.booking.count(),
      db.booking.aggregate({
        where: { status: { in: ['confirmed', 'completed'] } },
        _sum: { finalAmount: true }
      }),
      db.user.count({ where: { emailVerified: true } }),
      db.partner.count({ where: { isVerified: true, isActive: true } }),
      db.booking.count({ where: { status: 'confirmed' } })
    ])

    // Get recent data
    const [recentUsers, recentPartners, recentBookings] = await Promise.all([
      db.user.findMany({
        orderBy: { createdAt: 'desc' },
        take: 5,
        select: {
          id: true,
          name: true,
          email: true,
          createdAt: true,
          emailVerified: true
        }
      }),
      db.partner.findMany({
        orderBy: { createdAt: 'desc' },
        take: 5,
        select: {
          id: true,
          businessName: true,
          businessType: true,
          email: true,
          isVerified: true,
          isActive: true,
          createdAt: true
        }
      }),
      db.booking.findMany({
        orderBy: { createdAt: 'desc' },
        take: 10,
        include: {
          user: {
            select: {
              name: true,
              email: true
            }
          },
          partner: {
            select: {
              businessName: true,
              businessType: true
            }
          },
          bookingItems: {
            include: {
              listing: {
                select: {
                  title: true,
                  category: true
                }
              }
            }
          }
        }
      })
    ])

    // Get listings by category
    const listingsByCategory = await db.listing.groupBy({
      by: ['category'],
      _count: true
    })

    // Get monthly revenue (last 6 months)
    const monthlyRevenue = await getMonthlyRevenue()

    return NextResponse.json({
      stats: {
        totalUsers,
        totalPartners,
        totalListings,
        totalBookings,
        totalRevenue: totalRevenue._sum.finalAmount || 0,
        activeUsers,
        activePartners,
        confirmedBookings
      },
      recentData: {
        users: recentUsers,
        partners: recentPartners,
        bookings: recentBookings
      },
      analytics: {
        listingsByCategory,
        monthlyRevenue
      }
    })

  } catch (error) {
    console.error('Admin dashboard error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

async function getMonthlyRevenue() {
  // Get revenue for the last 6 months
  const sixMonthsAgo = new Date()
  sixMonthsAgo.setMonth(sixMonthsAgo.getMonth() - 6)

  const monthlyData = await db.$queryRaw`
    SELECT 
      strftime('%Y-%m', createdAt) as month,
      SUM(finalAmount) as revenue,
      COUNT(*) as bookings
    FROM bookings 
    WHERE createdAt >= ${sixMonthsAgo.toISOString()}
      AND status IN ('confirmed', 'completed')
    GROUP BY strftime('%Y-%m', createdAt)
    ORDER BY month
  ` as Array<{
    month: string
    revenue: number
    bookings: number
  }>

  return monthlyData
}