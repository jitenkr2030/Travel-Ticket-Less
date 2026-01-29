import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import jwt from 'jsonwebtoken'

export async function GET(request: NextRequest) {
  try {
    const token = request.cookies.get('partner-auth-token')?.value

    if (!token) {
      return NextResponse.json(
        { error: 'Not authenticated' },
        { status: 401 }
      )
    }

    // Verify token
    const decoded = jwt.verify(token, process.env.JWT_SECRET || 'fallback-secret') as {
      partnerId: string
      email: string
      role: string
    }

    if (decoded.role !== 'partner') {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 403 }
      )
    }

    // Get partner data
    const partner = await db.partner.findUnique({
      where: { id: decoded.partnerId },
      include: {
        listings: {
          include: {
            bookingItems: {
              include: {
                booking: {
                  include: {
                    user: {
                      select: {
                        name: true,
                        email: true,
                        phone: true
                      }
                    }
                  }
                }
              }
            },
            reviews: {
              include: {
                user: {
                  select: {
                    name: true
                  }
                }
              }
            }
          }
        },
        bookings: {
          include: {
            bookingItems: {
              include: {
                listing: true
              }
            },
            user: {
              select: {
                name: true,
                email: true
              }
            }
          }
        },
        payouts: {
          orderBy: { createdAt: 'desc' },
          take: 10
        }
      }
    })

    if (!partner) {
      return NextResponse.json(
        { error: 'Partner not found' },
        { status: 404 }
      )
    }

    // Calculate dashboard stats
    const totalListings = partner.listings.length
    const activeListings = partner.listings.filter(l => l.isActive).length
    const totalBookings = partner.bookings.length
    const confirmedBookings = partner.bookings.filter(b => b.status === 'confirmed').length
    const totalRevenue = partner.bookings
      .filter(b => b.status === 'confirmed' || b.status === 'completed')
      .reduce((sum, b) => sum + b.finalAmount, 0)
    
    const totalReviews = partner.listings.reduce((sum, l) => sum + l.reviews.length, 0)
    const averageRating = partner.listings.reduce((sum, l) => sum + (l.rating * l.totalReviews), 0) / 
                          partner.listings.reduce((sum, l) => sum + l.totalReviews, 0) || 0

    // Recent bookings
    const recentBookings = partner.bookings
      .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
      .slice(0, 5)

    // Parse JSON fields
    const formattedPartner = {
      ...partner,
      listings: partner.listings.map(listing => ({
        ...listing,
        images: listing.images ? JSON.parse(listing.images) : [],
        amenities: listing.amenities ? JSON.parse(listing.amenities) : []
      }))
    }

    return NextResponse.json({
      partner: formattedPartner,
      stats: {
        totalListings,
        activeListings,
        totalBookings,
        confirmedBookings,
        totalRevenue,
        totalReviews,
        averageRating: Number(averageRating.toFixed(1))
      },
      recentBookings: recentBookings.map(booking => ({
        ...booking,
        bookingItems: booking.bookingItems.map(item => ({
          ...item,
          listing: {
            ...item.listing,
            images: item.listing.images ? JSON.parse(item.listing.images) : []
          }
        }))
      }))
    })

  } catch (error) {
    console.error('Partner dashboard error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}