import { PrismaClient } from '@prisma/client'

const db = new PrismaClient()

async function clearPartners() {
  console.log('🗑️ Clearing existing partners and listings...')
  
  try {
    // Delete in order to respect foreign key constraints
    await db.pricingOption.deleteMany()
    await db.bookingItem.deleteMany()
    await db.listing.deleteMany()
    await db.partner.deleteMany()
    
    console.log('✅ Cleared existing partners and listings')
  } catch (error) {
    console.error('❌ Error clearing data:', error)
  } finally {
    await db.$disconnect()
  }
}

clearPartners()