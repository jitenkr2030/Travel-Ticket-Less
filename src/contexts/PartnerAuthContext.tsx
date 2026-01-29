'use client'

import React, { createContext, useContext, useEffect, useState } from 'react'

interface Partner {
  id: string
  email: string
  businessName: string
  businessType: string
  isVerified: boolean
  isActive: boolean
}

interface PartnerAuthContextType {
  partner: Partner | null
  login: (email: string, password: string) => Promise<void>
  logout: () => Promise<void>
  loading: boolean
}

const PartnerAuthContext = createContext<PartnerAuthContextType | undefined>(undefined)

export function PartnerAuthProvider({ children }: { children: React.ReactNode }) {
  const [partner, setPartner] = useState<Partner | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    checkAuth()
  }, [])

  const checkAuth = async () => {
    try {
      const response = await fetch('/api/partner/dashboard')
      if (response.ok) {
        const data = await response.json()
        setPartner(data.partner)
      }
    } catch (error) {
      console.error('Partner auth check failed:', error)
    } finally {
      setLoading(false)
    }
  }

  const login = async (email: string, password: string) => {
    const response = await fetch('/api/partner/auth/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email, password }),
    })

    if (!response.ok) {
      const error = await response.json()
      throw new Error(error.error || 'Login failed')
    }

    const data = await response.json()
    setPartner(data.partner)
  }

  const logout = async () => {
    await fetch('/api/partner/auth/logout', { method: 'POST' })
    setPartner(null)
  }

  return (
    <PartnerAuthContext.Provider value={{ partner, login, logout, loading }}>
      {children}
    </PartnerAuthContext.Provider>
  )
}

export function usePartnerAuth() {
  const context = useContext(PartnerAuthContext)
  if (context === undefined) {
    throw new Error('usePartnerAuth must be used within a PartnerAuthProvider')
  }
  return context
}