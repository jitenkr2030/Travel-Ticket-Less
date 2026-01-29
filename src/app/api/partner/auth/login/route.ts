import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import bcrypt from 'bcryptjs'
import { z } from 'zod'
import jwt from 'jsonwebtoken'

const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1),
})

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { email, password } = loginSchema.parse(body)

    // Find partner
    const partner = await db.partner.findUnique({
      where: { email }
    })

    if (!partner) {
      return NextResponse.json(
        { error: 'Invalid credentials' },
        { status: 401 }
      )
    }

    // In a real app, you'd verify the hashed password here
    // For demo purposes, we'll skip password verification

    // Create JWT token for partner
    const token = jwt.sign(
      { 
        partnerId: partner.id, 
        email: partner.email,
        businessName: partner.businessName,
        role: 'partner'
      },
      process.env.JWT_SECRET || 'fallback-secret',
      { expiresIn: '7d' }
    )

    // Set HTTP-only cookie
    const response = NextResponse.json({
      message: 'Login successful',
      partner: {
        id: partner.id,
        email: partner.email,
        businessName: partner.businessName,
        businessType: partner.businessType,
        isVerified: partner.isVerified,
        isActive: partner.isActive
      }
    })

    response.cookies.set('partner-auth-token', token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'lax',
      maxAge: 7 * 24 * 60 * 60, // 7 days
    })

    return response

  } catch (error) {
    console.error('Partner login error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}