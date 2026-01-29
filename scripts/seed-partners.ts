import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

const samplePartners = [
  {
    email: 'goa-paradise-resort@example.com',
    phone: '+919876543210',
    businessName: 'Goa Paradise Resort',
    businessType: 'hotel',
    description: 'Luxury beachfront resort in South Goa with stunning ocean views and world-class amenities.',
    website: 'https://goaparadiserort.com',
    address: 'Palolem Beach, South Goa',
    city: 'Goa',
    state: 'Goa',
    country: 'India',
    postalCode: '403702',
    latitude: 15.0108,
    longitude: 74.0241,
    gstNumber: '29AAAPG1234C1ZV',
    panNumber: 'AAAPG1234C',
    bankAccount: '123456789012',
    ifscCode: 'SBIN0001234',
    commissionRate: 0.10,
    rating: 4.5,
    totalReviews: 156,
    isVerified: true,
    isActive: true
  },
  {
    email: 'kerala-backwaters-cruises@example.com',
    phone: '+919876543211',
    businessName: 'Kerala Backwaters Cruises',
    businessType: 'tour_operator',
    description: 'Authentic houseboat experiences in the serene backwaters of Kerala.',
    website: 'https://keralabackwaterscruises.com',
    address: 'Alappuzha Boat Jetty',
    city: 'Alappuzha',
    state: 'Kerala',
    country: 'India',
    postalCode: '688001',
    latitude: 9.4981,
    longitude: 76.3388,
    gstNumber: '29AAKBC5678D2ZV',
    panNumber: 'AAKBC5678D',
    bankAccount: '234567890123',
    ifscCode: 'ICIC0002345',
    commissionRate: 0.12,
    rating: 4.7,
    totalReviews: 89,
    isVerified: true,
    isActive: true
  },
  {
    email: 'rajasthan-heritage-tours@example.com',
    phone: '+919876543212',
    businessName: 'Rajasthan Heritage Tours',
    businessType: 'tour_operator',
    description: 'Premium heritage tours and cultural experiences across Rajasthan.',
    website: 'https://rajasthanheritagetours.com',
    address: 'M.I. Road, Jaipur',
    city: 'Jaipur',
    state: 'Rajasthan',
    country: 'India',
    postalCode: '302001',
    latitude: 26.9124,
    longitude: 75.7873,
    gstNumber: '29AARHT9012E3ZV',
    panNumber: 'AARHT9012E',
    bankAccount: '345678901234',
    ifscCode: 'HDFC0003456',
    commissionRate: 0.15,
    rating: 4.6,
    totalReviews: 234,
    isVerified: true,
    isActive: true
  }
]

const sampleListings = [
  {
    partnerId: '', // Will be set after creating partners
    title: 'Ocean View Deluxe Room',
    description: 'Spacious deluxe room with panoramic ocean views, king-size bed, and private balcony.',
    category: 'hotel',
    subCategory: 'beach',
    location: 'Palolem Beach, South Goa',
    city: 'Goa',
    state: 'Goa',
    country: 'India',
    latitude: 15.0108,
    longitude: 74.0241,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?w=800&h=600&fit=crop'
    ],
    amenities: ['Air Conditioning', 'Mini Bar', 'Safe', 'WiFi', 'Room Service', 'Balcony'],
    price: 8000,
    currency: 'INR',
    pricingType: 'per_night',
    maxGuests: 2,
    available: true,
    instantBooking: true,
    checkInTime: '14:00',
    checkOutTime: '11:00',
    cancellationPolicy: 'moderate',
    houseRules: 'No smoking, No pets, Quiet hours after 10 PM',
    safetyFeatures: ['24/7 Security', 'Fire Extinguisher', 'First Aid Kit'],
    accessibility: ['Wheelchair Accessible', 'Elevator Access'],
    minBookingDays: 1,
    maxBookingDays: 30,
    rating: 4.5,
    totalReviews: 89,
    isFeatured: true,
    isActive: true
  },
  {
    partnerId: '', // Will be set after creating partners
    title: 'Premium Houseboat Experience',
    description: 'Luxury houseboat with 2 bedrooms, living area, and personal chef for authentic Kerala experience.',
    category: 'tour',
    subCategory: 'backwater',
    location: 'Alappuzha Backwaters',
    city: 'Alappuzha',
    state: 'Kerala',
    country: 'India',
    latitude: 9.4981,
    longitude: 76.3388,
    images: [
      'https://images.unsplash.com/photo-1609936804658-f3b46959c422?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop'
    ],
    amenities: ['Bedrooms', 'Kitchen', 'Living Area', 'Sun Deck', 'Personal Chef', 'Fishing Equipment'],
    price: 15000,
    currency: 'INR',
    pricingType: 'per_night',
    maxGuests: 4,
    available: true,
    instantBooking: false,
    checkInTime: '12:00',
    checkOutTime: '10:00',
    cancellationPolicy: 'strict',
    houseRules: 'No loud music after 9 PM, Respect local customs',
    safetyFeatures: ['Life Jackets', 'Emergency Raft', 'First Aid Kit'],
    accessibility: ['Limited Accessibility'],
    minBookingDays: 2,
    maxBookingDays: 7,
    rating: 4.7,
    totalReviews: 67,
    isFeatured: true,
    isActive: true
  },
  {
    partnerId: '', // Will be set after creating partners
    title: 'Jaipur Heritage City Tour',
    description: 'Complete guided tour of Jaipur including Amber Fort, City Palace, and local markets.',
    category: 'tour',
    subCategory: 'heritage',
    location: 'Jaipur City',
    city: 'Jaipur',
    state: 'Rajasthan',
    country: 'India',
    latitude: 26.9124,
    longitude: 75.7873,
    images: [
      'https://images.unsplash.com/photo-1524492442931-8b5b66d9b6ae?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1476224473325-38a49c078b62?w=800&h=600&fit=crop'
    ],
    amenities: ['Transportation', 'Guide', 'Entrance Fees', 'Lunch', 'Bottled Water'],
    price: 3500,
    currency: 'INR',
    pricingType: 'per_person',
    maxGuests: 6,
    available: true,
    instantBooking: true,
    checkInTime: '09:00',
    checkOutTime: '18:00',
    cancellationPolicy: 'flexible',
    houseRules: 'Conservative dress code for temples, No photography in restricted areas',
    safetyFeatures: ['First Aid Kit', 'Emergency Contacts'],
    accessibility: ['Partial Accessibility'],
    minBookingDays: 1,
    maxBookingDays: 1,
    rating: 4.6,
    totalReviews: 156,
    isFeatured: false,
    isActive: true
  }
]

async function seedPartnersAndListings() {
  console.log('🏢 Seeding partners and listings...')
  
  try {
    // Create partners
    const createdPartners = []
    for (const partnerData of samplePartners) {
      const partner = await db.partner.create({
        data: partnerData
      })
      createdPartners.push(partner)
      console.log(`✅ Created partner: ${partner.businessName}`)
    }

    // Create listings for each partner
    for (let i = 0; i < createdPartners.length; i++) {
      const partner = createdPartners[i]
      const listingData = { ...sampleListings[i] }
      listingData.partnerId = partner.id

      const listing = await db.listing.create({
        data: {
          ...listingData,
          images: JSON.stringify(listingData.images),
          amenities: JSON.stringify(listingData.amenities),
          safetyFeatures: JSON.stringify(listingData.safetyFeatures),
          accessibility: JSON.stringify(listingData.accessibility),
        }
      })
      console.log(`✅ Created listing: ${listing.title} for ${partner.businessName}`)

      // Create some pricing options
      if (listing.category === 'hotel') {
        await db.pricingOption.create({
          data: {
            listingId: listing.id,
            name: 'Ocean View Suite',
            description: 'Larger suite with separate living area',
            price: 12000,
            currency: 'INR',
            maxGuests: 3,
            amenities: JSON.stringify(['Living Area', 'Jacuzzi', 'Mini Bar Premium']),
            isActive: true
          }
        })
      } else if (listing.category === 'tour') {
        await db.pricingOption.create({
          data: {
            listingId: listing.id,
            name: 'Private Tour',
            description: 'Exclusive private tour with personal guide',
            price: listing.price * 2,
            currency: 'INR',
            maxGuests: 2,
            amenities: JSON.stringify(['Private Vehicle', 'Personal Guide', 'Flexible Timing']),
            isActive: true
          }
        })
      }
    }

    console.log('🎉 Partners and listings seeded successfully!')
    
    // Output login credentials for testing
    console.log('\n🔑 Partner Login Credentials:')
    console.log('1. Goa Paradise Resort: goa-paradise-resort@example.com')
    console.log('2. Kerala Backwaters: kerala-backwaters-cruises@example.com') 
    console.log('3. Rajasthan Heritage: rajasthan-heritage-tours@example.com')
    console.log('(Password: any password for demo purposes)')
    
  } catch (error) {
    console.error('❌ Error seeding partners and listings:', error)
  } finally {
    await db.$disconnect()
  }
}

seedPartnersAndListings()