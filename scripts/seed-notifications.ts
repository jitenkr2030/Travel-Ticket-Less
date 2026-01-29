import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

async function createSampleNotifications() {
  console.log('🔔 Creating sample notifications...')
  
  try {
    // Get first user
    const user = await db.user.findFirst()
    if (!user) {
      console.log('❌ No users found. Please create a user first.')
      return
    }

    // Get first booking
    const booking = await db.booking.findFirst({
      where: { userId: user.id }
    })

    const sampleNotifications = [
      {
        userId: user.id,
        type: 'booking',
        title: 'Booking Confirmed!',
        message: 'Your Goa Paradise Resort booking has been confirmed. Get ready for an amazing beach vacation!',
        data: JSON.stringify({ bookingId: booking?.id }),
        isRead: false,
        isPush: true,
        isEmail: true,
        bookingId: booking?.id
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
        message: 'Your payment of ₹8,999 for Goa Paradise Resort has been processed successfully.',
        data: JSON.stringify({ amount: 8999, currency: 'INR' }),
        isRead: true,
        isPush: true,
        isEmail: true
      },
      {
        userId: user.id,
        type: 'booking',
        title: 'Check-in Available',
        message: 'You can now check-in for your Goa trip. Your digital pass is ready in your wallet!',
        data: JSON.stringify({ bookingId: booking?.id, qrAvailable: true }),
        isRead: false,
        isPush: true,
        isEmail: false,
        bookingId: booking?.id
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

    console.log('🎉 Sample notifications created successfully!')
    
  } catch (error) {
    console.error('❌ Error creating notifications:', error)
  } finally {
    await db.$disconnect()
  }
}

createSampleNotifications()