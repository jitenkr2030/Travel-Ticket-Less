import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

async function createSampleUserAndNotifications() {
  console.log('👤 Creating sample user and notifications...')
  
  try {
    // Create sample user
    const user = await db.user.create({
      data: {
        email: 'demo@travelticketless.com',
        name: 'Demo User',
        phone: '+919876543210',
        preferredLanguage: 'en',
        preferredCurrency: 'INR',
        walletBalance: 50000,
        membershipLevel: 'gold',
        emailVerified: true,
        phoneVerified: true
      }
    })
    console.log(`✅ Created user: ${user.name}`)

    // Create sample booking
    const listing = await db.listing.findFirst()
    if (!listing) {
      console.log('❌ No listings found. Please seed listings first.')
      return
    }

    const booking = await db.booking.create({
      data: {
        userId: user.id,
        partnerId: listing.partnerId,
        bookingNumber: 'TT' + Date.now().toString().slice(-8),
        status: 'confirmed',
        totalAmount: 8999,
        taxAmount: 1620,
        finalAmount: 10619,
        paymentStatus: 'paid',
        bookingType: listing.category,
        checkInDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000), // 3 days from now
        checkOutDate: new Date(Date.now() + 6 * 24 * 60 * 60 * 1000), // 6 days from now
        numberOfGuests: 2,
        bookingItems: {
          create: {
            listingId: listing.id,
            serviceDate: new Date(Date.now() + 3 * 24 * 60 * 60 * 1000),
            quantity: 2,
            unitPrice: listing.price,
            totalPrice: listing.price * 2
          }
        }
      }
    })
    console.log(`✅ Created booking: ${booking.bookingNumber}`)

    // Create sample notifications
    const sampleNotifications = [
      {
        userId: user.id,
        type: 'booking',
        title: 'Booking Confirmed!',
        message: 'Your Goa Paradise Resort booking has been confirmed. Get ready for an amazing beach vacation!',
        data: JSON.stringify({ bookingId: booking.id }),
        isRead: false,
        isPush: true,
        isEmail: true,
        bookingId: booking.id
      },
      {
        userId: user.id,
        type: 'trip_reminder',
        title: 'Trip Reminder',
        message: 'Your trip to Goa is in 3 days! Don\'t forget to pack your sunscreen and beach essentials.',
        data: JSON.stringify({ destination: 'Goa', daysLeft: 3 }),
        isRead: false,
        isPush: true,
        isEmail: false
      },
      {
        userId: user.id,
        type: 'payment',
        title: 'Payment Successful',
        message: 'Your payment of ₹10,619 for Goa Paradise Resort has been processed successfully.',
        data: JSON.stringify({ amount: 10619, currency: 'INR' }),
        isRead: true,
        isPush: true,
        isEmail: true
      },
      {
        userId: user.id,
        type: 'booking',
        title: 'Check-in Available',
        message: 'You can now check-in for your Goa trip. Your digital pass is ready in your wallet!',
        data: JSON.stringify({ bookingId: booking.id, qrAvailable: true }),
        isRead: false,
        isPush: true,
        isEmail: false,
        bookingId: booking.id
      },
      {
        userId: user.id,
        type: 'promotion',
        title: 'Special Offer!',
        message: 'Get 20% off on your next Kerala Backwaters trip. Use code: KERALA20',
        data: JSON.stringify({ discount: 20, code: 'KERALA20', destination: 'Kerala' }),
        isRead: true,
        isPush: false,
        isEmail: true
      }
    ]

    for (const notification of sampleNotifications) {
      await db.notification.create({
        data: notification
      })
      console.log(`✅ Created notification: ${notification.title}`)
    }

    console.log('🎉 Sample user and notifications created successfully!')
    console.log('\n🔑 Demo Login Credentials:')
    console.log('Email: demo@travelticketless.com')
    console.log('Password: any password for demo purposes')
    
  } catch (error) {
    console.error('❌ Error creating sample data:', error)
  } finally {
    await db.$disconnect()
  }
}

createSampleUserAndNotifications()