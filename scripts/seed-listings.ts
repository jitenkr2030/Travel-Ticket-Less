import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

const sampleListings = [
  {
    partnerId: 'partner-1', // We'll create a simple partner first
    title: 'Sea View Paradise Resort - Goa',
    description: 'Luxury beachfront resort with stunning ocean views, private beach access, and world-class amenities. Perfect for couples and families seeking a tropical paradise.',
    category: 'hotel',
    subCategory: 'beach-resort',
    location: 'Baga Beach, Goa',
    city: 'Goa',
    state: 'Goa',
    country: 'India',
    latitude: 15.5543,
    longitude: 73.7515,
    images: [
      'https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1571003123894-1f0594d2b5d9?w=800&h=600&fit=crop'
    ],
    amenities: ['WiFi', 'Pool', 'Spa', 'Restaurant', 'Bar', 'Gym', 'Beach Access', 'Room Service'],
    price: 8000,
    currency: 'INR',
    pricingType: 'per_night',
    maxGuests: 4,
    checkInTime: '14:00',
    checkOutTime: '11:00',
    cancellationPolicy: 'moderate',
    houseRules: 'No pets, No smoking in rooms, Quiet hours after 10 PM',
    safetyFeatures: ['24/7 Security', 'Fire Extinguishers', 'First Aid', 'CCTV'],
    accessibility: ['Wheelchair Accessible', 'Elevator Access', 'Accessible Parking'],
    minBookingDays: 1,
    maxBookingDays: 30,
    rating: 4.5,
    totalReviews: 128,
    isFeatured: true,
    isActive: true
  },
  {
    partnerId: 'partner-1',
    title: 'Heritage Haveli - Rajasthan',
    description: 'Experience royal Rajasthani hospitality in this beautifully restored heritage haveli. Traditional architecture with modern comforts.',
    category: 'hotel',
    subCategory: 'heritage-hotel',
    location: 'Jaipur, Rajasthan',
    city: 'Jaipur',
    state: 'Rajasthan',
    country: 'India',
    latitude: 26.9124,
    longitude: 75.7873,
    images: [
      'https://images.unsplash.com/photo-1590490360273-2bf32a372b63?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1582719508461-905c673771fd?w=800&h=600&fit=crop'
    ],
    amenities: ['WiFi', 'Restaurant', 'Bar', 'Spa', 'Traditional Decor', 'Courtyard', 'Rooftop Restaurant'],
    price: 6000,
    currency: 'INR',
    pricingType: 'per_night',
    maxGuests: 3,
    checkInTime: '12:00',
    checkOutTime: '10:00',
    cancellationPolicy: 'moderate',
    houseRules: 'Respect local customs, Dress code for dining',
    safetyFeatures: ['24/7 Security', 'Fire Safety', 'Doctor on Call'],
    accessibility: ['Limited Accessibility'],
    minBookingDays: 2,
    maxBookingDays: 15,
    rating: 4.7,
    totalReviews: 89,
    isFeatured: true,
    isActive: true
  },
  {
    partnerId: 'partner-2',
    title: 'North India Cultural Tour',
    description: '7-day immersive cultural tour covering Delhi, Agra, and Jaipur. Includes guided tours, monument entries, and authentic experiences.',
    category: 'tour',
    subCategory: 'cultural-tour',
    location: 'Delhi - Agra - Jaipur',
    city: 'Delhi',
    state: 'Delhi',
    country: 'India',
    latitude: 28.6139,
    longitude: 77.2090,
    images: [
      'https://images.unsplash.com/photo-1524492442931-8b5b66d9b6ae?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1476224473325-38a49c078b62?w=800&h=600&fit=crop'
    ],
    amenities: ['Guide', 'Transport', 'Meals', 'Monument Entries', 'Hotel Accommodation'],
    price: 25000,
    currency: 'INR',
    pricingType: 'per_person',
    maxGuests: 20,
    cancellationPolicy: 'strict',
    houseRules: 'Follow dress code at religious sites, Be on time for departures',
    safetyFeatures: ['Travel Insurance', 'Emergency Support', 'First Aid Kit'],
    accessibility: ['Partial Accessibility'],
    minBookingDays: 7,
    maxBookingDays: 7,
    rating: 4.8,
    totalReviews: 156,
    isFeatured: true,
    isActive: true
  },
  {
    partnerId: 'partner-3',
    title: 'Water Sports Adventure - Goa',
    description: 'Exciting water sports package including parasailing, jet skiing, banana boat ride, and scuba diving for thrill seekers.',
    category: 'activity',
    subCategory: 'water-sports',
    location: 'Calangute Beach, Goa',
    city: 'Goa',
    state: 'Goa',
    country: 'India',
    latitude: 15.5494,
    longitude: 73.7778,
    images: [
      'https://images.unsplash.com/photo-1544551763-46a013bb70d5?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&h=600&fit=crop'
    ],
    amenities: ['Equipment', 'Instructor', 'Safety Gear', 'Photography', 'Refreshments'],
    price: 3500,
    currency: 'INR',
    pricingType: 'per_person',
    maxGuests: 10,
    cancellationPolicy: 'flexible',
    houseRules: 'Must know swimming, Follow safety instructions',
    safetyFeatures: ['Life Jackets', 'Professional Instructors', 'Emergency Boat'],
    accessibility: ['Not Recommended for Pregnant Women'],
    minBookingDays: 1,
    maxBookingDays: 1,
    rating: 4.6,
    totalReviews: 203,
    isFeatured: false,
    isActive: true
  },
  {
    partnerId: 'partner-4',
    title: 'Private Airport Transfer - Delhi',
    description: 'Comfortable and reliable private airport transfer service with professional drivers and air-conditioned vehicles.',
    category: 'transport',
    subCategory: 'airport-transfer',
    location: 'Indira Gandhi International Airport',
    city: 'Delhi',
    state: 'Delhi',
    country: 'India',
    latitude: 28.5665,
    longitude: 77.1031,
    images: [
      'https://images.unsplash.com/photo-1550355291-bbee04a92027?w=800&h=600&fit=crop'
    ],
    amenities: ['Air Conditioning', 'Professional Driver', 'Luggage Assistance', 'WiFi'],
    price: 1500,
    currency: 'INR',
    pricingType: 'per_trip',
    maxGuests: 4,
    cancellationPolicy: 'flexible',
    houseRules: 'No smoking in vehicle, Extra luggage charges may apply',
    safetyFeatures: ['GPS Tracking', 'Emergency Contact', 'Insurance'],
    accessibility: ['Wheelchair Accessible Vehicle Available'],
    minBookingDays: 1,
    maxBookingDays: 1,
    rating: 4.4,
    totalReviews: 412,
    isFeatured: false,
    isActive: true
  },
  {
    partnerId: 'partner-2',
    title: 'Houseboat Stay - Kerala Backwaters',
    description: 'Traditional Kerala houseboat experience with overnight stay, authentic meals, and scenic backwater cruise.',
    category: 'hotel',
    subCategory: 'houseboat',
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
    amenities: ['Bedroom', 'Kitchen', 'Deck', 'Meals Included', 'Crew Service'],
    price: 12000,
    currency: 'INR',
    pricingType: 'per_night',
    maxGuests: 6,
    checkInTime: '12:00',
    checkOutTime: '09:00',
    cancellationPolicy: 'moderate',
    houseRules: 'No loud music after 9 PM, Follow crew instructions',
    safetyFeatures: ['Life Jackets', 'Emergency Raft', 'First Aid'],
    accessibility: ['Limited Accessibility'],
    minBookingDays: 1,
    maxBookingDays: 3,
    rating: 4.9,
    totalReviews: 167,
    isFeatured: true,
    isActive: true
  }
]

const samplePartners = [
  {
    email: 'goa-resorts@travelticketless.com',
    phone: '+919876543210',
    businessName: 'Goa Paradise Hospitality',
    businessType: 'hotel',
    description: 'Premium hotel chain in Goa offering beachfront properties',
    address: 'Baga Beach, Goa',
    city: 'Goa',
    state: 'Goa',
    country: 'India',
    postalCode: '403516',
    latitude: 15.5543,
    longitude: 73.7515,
    gstNumber: '29AAAPG1234C1ZV',
    panNumber: 'AAAPG1234C',
    commissionRate: 0.12,
    rating: 4.5,
    totalReviews: 217,
    isVerified: true,
    isActive: true
  },
  {
    email: 'heritage-tours@travelticketless.com',
    phone: '+919876543211',
    businessName: 'Heritage Tours India',
    businessType: 'tour_operator',
    description: 'Specialized cultural and heritage tours across India',
    address: 'Connaught Place, New Delhi',
    city: 'Delhi',
    state: 'Delhi',
    country: 'India',
    postalCode: '110001',
    latitude: 28.6139,
    longitude: 77.2090,
    gstNumber: '07AAACH5678B1ZV',
    panNumber: 'AAACH5678B',
    commissionRate: 0.15,
    rating: 4.8,
    totalReviews: 342,
    isVerified: true,
    isActive: true
  },
  {
    email: 'adventure-sports@travelticketless.com',
    phone: '+919876543212',
    businessName: 'Adventure Sports Goa',
    businessType: 'activity_provider',
    description: 'Water sports and adventure activities in Goa',
    address: 'Calangute Beach, Goa',
    city: 'Goa',
    state: 'Goa',
    country: 'India',
    postalCode: '403516',
    latitude: 15.5494,
    longitude: 73.7778,
    gstNumber: '29AAACD9012E1ZV',
    panNumber: 'AAACD9012E',
    commissionRate: 0.20,
    rating: 4.6,
    totalReviews: 189,
    isVerified: true,
    isActive: true
  },
  {
    email: 'city-transports@travelticketless.com',
    phone: '+919876543213',
    businessName: 'City Transports',
    businessType: 'transport',
    description: 'Reliable transportation services across major cities',
    address: 'IGI Airport, New Delhi',
    city: 'Delhi',
    state: 'Delhi',
    country: 'India',
    postalCode: '110037',
    latitude: 28.5665,
    longitude: 77.1031,
    gstNumber: '07AAACE3456F1ZV',
    panNumber: 'AAACE3456F',
    commissionRate: 0.10,
    rating: 4.4,
    totalReviews: 523,
    isVerified: true,
    isActive: true
  }
]

async function seedPartnersAndListings() {
  console.log('🏢 Seeding partners and listings...')
  
  try {
    // Create partners first
    const createdPartners = []
    for (const partner of samplePartners) {
      const createdPartner = await db.partner.create({
        data: partner
      })
      createdPartners.push(createdPartner)
      console.log(`✅ Created partner: ${partner.businessName}`)
    }

    // Update listings with correct partner IDs
    const listingsWithPartnerIds = sampleListings.map((listing, index) => ({
      ...listing,
      partnerId: createdPartners[index % createdPartners.length].id
    }))

    // Create listings
    for (const listing of listingsWithPartnerIds) {
      const createdListing = await db.listing.create({
        data: {
          ...listing,
          images: JSON.stringify(listing.images),
          amenities: JSON.stringify(listing.amenities),
          safetyFeatures: JSON.stringify(listing.safetyFeatures),
          accessibility: JSON.stringify(listing.accessibility)
        }
      })

      // Create pricing options for hotels
      if (listing.category === 'hotel') {
        await db.pricingOption.createMany({
          data: [
            {
              listingId: createdListing.id,
              name: 'Standard Room',
              description: 'Comfortable room with basic amenities',
              price: listing.price,
              maxGuests: 2,
              amenities: JSON.stringify(['WiFi', 'AC', 'TV', 'Attached Bathroom'])
            },
            {
              listingId: createdListing.id,
              name: 'Deluxe Room',
              description: 'Spacious room with premium amenities',
              price: Math.round(listing.price * 1.5),
              maxGuests: listing.maxGuests || 3,
              amenities: JSON.stringify(['WiFi', 'AC', 'TV', 'Mini Bar', 'Balcony', 'Attached Bathroom'])
            }
          ]
        })
      }

      console.log(`✅ Created listing: ${listing.title}`)
    }
    
    console.log('🎉 Partners and listings seeded successfully!')
  } catch (error) {
    console.error('❌ Error seeding partners and listings:', error)
  } finally {
    await db.$disconnect()
  }
}

seedPartnersAndListings()