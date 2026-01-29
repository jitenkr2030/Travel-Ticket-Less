import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

const sampleDestinations = [
  {
    name: 'Goa',
    description: 'India\'s smallest state known for its beautiful beaches, vibrant nightlife, Portuguese heritage, and delicious seafood cuisine.',
    country: 'India',
    state: 'Goa',
    city: 'Panaji',
    category: 'beach',
    bestTimeToVisit: 'November to February',
    averageStay: '3-4 days',
    averageBudget: '₹8,000 - ₹15,000',
    images: [
      'https://images.unsplash.com/photo-1512343879784-a960340104d6?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1599619356368-73ebd8c6a8db?w=800&h=600&fit=crop'
    ],
    attractions: ['Baga Beach', 'Calangute Beach', 'Basilica of Bom Jesus', 'Fort Aguada', 'Dudhsagar Falls'],
    activities: ['Beach hopping', 'Water sports', 'Nightlife', 'Heritage walks', 'Seafood dining'],
    climate: 'Tropical monsoon',
    culture: 'Indo-Portuguese',
    cuisine: 'Goan seafood, Bebinca, Feni',
    transportation: 'Taxis, rental bikes, buses',
    accommodation: 'Beach resorts, guesthouses, villas',
    tips: 'Visit during the dry season for best beach experience. Try local Goan cuisine.',
    latitude: 15.4909,
    longitude: 73.8278,
    isPopular: true,
    isTrending: false,
    featuredRank: 1,
    searchTags: ['beach', 'party', 'portuguese', 'seafood', 'india']
  },
  {
    name: 'Kerala Backwaters',
    description: 'Serene network of lakes, canals, and rivers offering houseboat cruises, Ayurvedic treatments, and lush green landscapes.',
    country: 'India',
    state: 'Kerala',
    city: 'Alappuzha',
    category: 'heritage',
    bestTimeToVisit: 'September to March',
    averageStay: '2-3 days',
    averageBudget: '₹10,000 - ₹20,000',
    images: [
      'https://images.unsplash.com/photo-1609936804658-f3b46959c422?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=600&fit=crop'
    ],
    attractions: ['Alappuzha Backwaters', 'Kumarakom', 'Munnar', 'Thekkady', 'Kochi'],
    activities: ['Houseboat stay', 'Ayurvedic massage', 'Kathakali performance', 'Spice plantation tour'],
    climate: 'Tropical',
    culture: 'Dravidian',
    cuisine: 'Kerala Sadya, Appam, Stew, Coconut dishes',
    transportation: 'Houseboats, taxis, auto-rickshaws',
    accommodation: 'Houseboats, homestays, resorts',
    tips: 'Book houseboats in advance during peak season. Try traditional Kerala Sadya.',
    latitude: 9.4981,
    longitude: 76.3388,
    isPopular: true,
    isTrending: true,
    featuredRank: 2,
    searchTags: ['backwaters', 'houseboat', 'ayurveda', 'kerala', 'nature']
  },
  {
    name: 'Rajasthan',
    description: 'Land of kings known for magnificent forts, palaces, desert landscapes, colorful festivals, and royal heritage.',
    country: 'India',
    state: 'Rajasthan',
    city: 'Jaipur',
    category: 'heritage',
    bestTimeToVisit: 'October to March',
    averageStay: '5-7 days',
    averageBudget: '₹15,000 - ₹25,000',
    images: [
      'https://images.unsplash.com/photo-1524492442931-8b5b66d9b6ae?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1476224473325-38a49c078b62?w=800&h=600&fit=crop'
    ],
    attractions: ['Amber Fort', 'City Palace Jaipur', 'Udaipur Lakes', 'Jaisalmer Fort', 'Ranthambore'],
    activities: ['Fort tours', 'Desert safari', 'Camel rides', 'Palace stays', 'Folk performances'],
    climate: 'Arid to semi-arid',
    culture: 'Rajputana',
    cuisine: 'Dal Baati Churma, Laal Maas, Ghevar',
    transportation: 'Taxis, trains, rental cars',
    accommodation: 'Heritage hotels, palaces, havelis',
    tips: 'Visit during winter for comfortable weather. Don\'t miss the Rajasthani thali.',
    latitude: 26.9124,
    longitude: 75.7873,
    isPopular: true,
    isTrending: false,
    featuredRank: 3,
    searchTags: ['forts', 'palaces', 'desert', 'heritage', 'rajasthan']
  },
  {
    name: 'Himalayan Adventure',
    description: 'Majestic mountain ranges offering trekking, spiritual retreats, adventure sports, and breathtaking landscapes.',
    country: 'India',
    state: 'Himachal Pradesh',
    city: 'Manali',
    category: 'adventure',
    bestTimeToVisit: 'March to June, September to November',
    averageStay: '4-6 days',
    averageBudget: '₹12,000 - ₹22,000',
    images: [
      'https://images.unsplash.com/photo-1464822759844-d150baec0494?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop'
    ],
    attractions: ['Rohtang Pass', 'Solang Valley', 'Hadimba Temple', 'Manikaran', 'Great Himalayan National Park'],
    activities: ['Trekking', 'Skiing', 'Paragliding', 'River rafting', 'Camping'],
    climate: 'Alpine',
    culture: 'Himalayan',
    cuisine: 'Himachali Dham, Siddu, Thukpa',
    transportation: 'Taxis, buses, rental bikes',
    accommodation: 'Mountain resorts, guesthouses, camps',
    tips: 'Carry warm clothing even in summer. Acclimatize properly before high-altitude activities.',
    latitude: 32.2432,
    longitude: 77.1892,
    isPopular: true,
    isTrending: true,
    featuredRank: 4,
    searchTags: ['mountains', 'adventure', 'trekking', 'himalayas', 'snow']
  },
  {
    name: 'Varanasi',
    description: 'Ancient spiritual city on the banks of Ganges, known for its ghats, temples, and mystical atmosphere.',
    country: 'India',
    state: 'Uttar Pradesh',
    city: 'Varanasi',
    category: 'spiritual',
    bestTimeToVisit: 'October to March',
    averageStay: '2-3 days',
    averageBudget: '₹6,000 - ₹12,000',
    images: [
      'https://images.unsplash.com/photo-1528722828814-77b9b83aafb2?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1593696140826-c58b021acf8b?w=800&h=600&fit=crop'
    ],
    attractions: ['Kashi Vishwanath Temple', 'Dashashwamedh Ghat', 'Sarnath', 'Man Mandir', 'Ganges Aarti'],
    activities: ['Ganga Aarti', 'Boat ride', 'Temple visits', 'Yoga and meditation'],
    climate: 'Humid subtropical',
    culture: 'Ancient Indian',
    cuisine: 'Banarasi paan, Kachori, Lassi, Chaat',
    transportation: 'Auto-rickshaws, cycle rickshaws, boats',
    accommodation: 'Guesthouses, hotels near ghats',
    tips: 'Respect local customs during religious ceremonies. Try the famous Banarasi paan.',
    latitude: 25.3176,
    longitude: 82.9739,
    isPopular: false,
    isTrending: true,
    featuredRank: 5,
    searchTags: ['spiritual', 'ganga', 'temples', 'ancient', 'varanasi']
  },
  {
    name: 'Andaman Islands',
    description: 'Tropical paradise with pristine beaches, coral reefs, and crystal-clear waters perfect for diving and relaxation.',
    country: 'India',
    state: 'Andaman and Nicobar Islands',
    city: 'Port Blair',
    category: 'beach',
    bestTimeToVisit: 'November to May',
    averageStay: '4-5 days',
    averageBudget: '₹20,000 - ₹35,000',
    images: [
      'https://images.unsplash.com/photo-1540202404-1b927e27f863?w=800&h=600&fit=crop',
      'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=600&fit=crop'
    ],
    attractions: ['Radhanagar Beach', 'Cellular Jail', 'Havelock Island', 'Neil Island', 'Ross Island'],
    activities: ['Scuba diving', 'Snorkeling', 'Beach relaxation', 'Sea walking', 'Bioluminescence'],
    climate: 'Tropical',
    culture: 'Island',
    cuisine: 'Seafood, coconut-based dishes, tropical fruits',
    transportation: 'Ferries, taxis, rental scooters',
    accommodation: 'Beach resorts, eco-lodges',
    tips: 'Book ferry tickets in advance. Carry cash as ATMs are limited on islands.',
    latitude: 11.6230,
    longitude: 92.4623,
    isPopular: false,
    isTrending: true,
    featuredRank: 6,
    searchTags: ['beach', 'diving', 'islands', 'coral', 'andaman']
  }
]

async function seedDestinations() {
  console.log('🌍 Seeding destinations...')
  
  try {
    for (const destination of sampleDestinations) {
      await db.destination.create({
        data: {
          ...destination,
          images: JSON.stringify(destination.images),
          attractions: JSON.stringify(destination.attractions),
          activities: JSON.stringify(destination.activities),
          searchTags: JSON.stringify(destination.searchTags),
        }
      })
      console.log(`✅ Created destination: ${destination.name}`)
    }
    
    console.log('🎉 Destinations seeded successfully!')
  } catch (error) {
    console.error('❌ Error seeding destinations:', error)
  } finally {
    await db.$disconnect()
  }
}

seedDestinations()