'use client'

import { useState, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Skeleton } from '@/components/ui/skeleton'
import { 
  Wallet, 
  ArrowUpRight, 
  ArrowDownLeft, 
  History,
  CreditCard,
  RefreshCw,
  Plus,
  Minus,
  Calendar,
  DollarSign,
  AlertCircle,
  CheckCircle,
  XCircle,
  QrCode,
  Ticket
} from 'lucide-react'
import { useAuth } from '@/contexts/AuthContext'
import Link from 'next/link'

interface WalletTransaction {
  id: string
  type: string
  amount: number
  currency: string
  description: string
  category: string
  referenceId?: string
  balance: number
  createdAt: string
}

interface WalletData {
  balance: number
  totalSpent: number
}

export default function WalletPage() {
  const { user } = useAuth()
  const [walletData, setWalletData] = useState<WalletData | null>(null)
  const [transactions, setTransactions] = useState<WalletTransaction[]>([])
  const [loading, setLoading] = useState(true)
  const [topupAmount, setTopupAmount] = useState('')
  const [topupLoading, setTopupLoading] = useState(false)
  const [message, setMessage] = useState('')
  const [activeTab, setActiveTab] = useState<'balance' | 'passes'>('balance')

  useEffect(() => {
    if (user) {
      fetchWalletData()
    }
  }, [user])

  const fetchWalletData = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/wallet?userId=${user?.id}`)
      if (response.ok) {
        const data = await response.json()
        setWalletData(data.wallet)
        setTransactions(data.transactions || [])
      }
    } catch (error) {
      console.error('Failed to fetch wallet data:', error)
      setMessage('Failed to load wallet data')
    } finally {
      setLoading(false)
    }
  }

  const handleTopup = async () => {
    if (!topupAmount || parseFloat(topupAmount) <= 0) {
      setMessage('Please enter a valid amount')
      return
    }

    setTopupLoading(true)
    setMessage('')

    try {
      const response = await fetch('/api/wallet', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          userId: user?.id,
          type: 'credit',
          amount: parseFloat(topupAmount),
          description: 'Wallet top-up',
          category: 'topup'
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setMessage('Wallet topped up successfully!')
        setTopupAmount('')
        fetchWalletData()
      } else {
        const error = await response.json()
        setMessage(error.error || 'Top-up failed')
      }
    } catch (error) {
      console.error('Top-up error:', error)
      setMessage('Failed to top up wallet')
    } finally {
      setTopupLoading(false)
    }
  }

  const getTransactionIcon = (type: string) => {
    return type === 'credit' ? ArrowDownLeft : ArrowUpRight
  }

  const getTransactionColor = (type: string) => {
    return type === 'credit' ? 'text-green-600' : 'text-red-600'
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'topup': return Plus
      case 'payment': return CreditCard
      case 'refund': return RefreshCw
      case 'cashback': return DollarSign
      default: return Wallet
    }
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0
    }).format(amount)
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <Alert>
          <AlertCircle className="h-4 w-4" />
          <AlertDescription>
            Please login to access your wallet.
          </AlertDescription>
        </Alert>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="container px-4 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="flex justify-center mb-4">
              <div className="p-3 bg-primary/10 rounded-full">
                <Wallet className="h-8 w-8 text-primary" />
              </div>
            </div>
            <h1 className="text-3xl font-bold mb-4">My Wallet</h1>
            <p className="text-muted-foreground">
              Manage your wallet balance and digital passes
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex space-x-1 mb-6 bg-muted p-1 rounded-lg w-fit mx-auto">
            <Button
              variant={activeTab === 'balance' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('balance')}
              className="flex items-center gap-2"
            >
              <Wallet className="h-4 w-4" />
              Balance
            </Button>
            <Button
              variant={activeTab === 'passes' ? 'default' : 'ghost'}
              onClick={() => setActiveTab('passes')}
              className="flex items-center gap-2"
            >
              <QrCode className="h-4 w-4" />
              Digital Passes
            </Button>
          </div>

          {loading ? (
            <div className="space-y-6">
              <Skeleton className="h-32 w-full" />
              <Skeleton className="h-64 w-full" />
            </div>
          ) : (
            <>
              {activeTab === 'balance' ? (
                <div className="space-y-6">
                  {/* Wallet Balance Card */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Wallet className="h-5 w-5" />
                        Wallet Balance
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="text-center p-6 bg-primary/5 rounded-lg">
                          <div className="text-3xl font-bold text-primary mb-2">
                            {walletData ? formatCurrency(walletData.balance) : '₹0'}
                          </div>
                          <div className="text-sm text-muted-foreground">Current Balance</div>
                        </div>
                        <div className="text-center p-6 bg-muted/50 rounded-lg">
                          <div className="text-2xl font-semibold mb-2">
                            {walletData ? formatCurrency(walletData.totalSpent) : '₹0'}
                          </div>
                          <div className="text-sm text-muted-foreground">Total Spent</div>
                        </div>
                        <div className="text-center p-6 bg-muted/50 rounded-lg">
                          <div className="text-2xl font-semibold mb-2">
                            {transactions.length}
                          </div>
                          <div className="text-sm text-muted-foreground">Transactions</div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Top-up Card */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <Plus className="h-5 w-5" />
                        Add Money to Wallet
                      </CardTitle>
                      <CardDescription>
                        Top up your wallet for easy and quick bookings
                      </CardDescription>
                    </CardHeader>
                    <CardContent>
                      <div className="flex gap-4">
                        <div className="flex-1">
                          <Label htmlFor="topup-amount">Amount (₹)</Label>
                          <Input
                            id="topup-amount"
                            type="number"
                            placeholder="Enter amount"
                            value={topupAmount}
                            onChange={(e) => setTopupAmount(e.target.value)}
                            min="100"
                            max="100000"
                            step="100"
                          />
                        </div>
                        <div className="flex items-end">
                          <Button
                            onClick={handleTopup}
                            disabled={topupLoading || !topupAmount}
                          >
                            {topupLoading ? (
                              <RefreshCw className="h-4 w-4 animate-spin" />
                            ) : (
                              <>
                                <Plus className="h-4 w-4 mr-2" />
                                Top Up
                              </>
                            )}
                          </Button>
                        </div>
                      </div>

                      {/* Quick Amount Buttons */}
                      <div className="mt-4">
                        <div className="text-sm text-muted-foreground mb-2">Quick amounts:</div>
                        <div className="flex flex-wrap gap-2">
                          {[500, 1000, 2500, 5000, 10000].map((amount) => (
                            <Button
                              key={amount}
                              variant="outline"
                              size="sm"
                              onClick={() => setTopupAmount(amount.toString())}
                            >
                              ₹{amount}
                            </Button>
                          ))}
                        </div>
                      </div>

                      {message && (
                        <Alert className="mt-4">
                          <AlertDescription>{message}</AlertDescription>
                        </Alert>
                      )}
                    </CardContent>
                  </Card>

                  {/* Transaction History */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="flex items-center gap-2">
                        <History className="h-5 w-5" />
                        Transaction History
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {transactions.length === 0 ? (
                        <div className="text-center py-8 text-muted-foreground">
                          <Wallet className="h-12 w-12 mx-auto mb-4 opacity-50" />
                          <p>No transactions yet</p>
                        </div>
                      ) : (
                        <div className="space-y-4">
                          {transactions.map((transaction) => {
                            const TransactionIcon = getTransactionIcon(transaction.type)
                            const CategoryIcon = getCategoryIcon(transaction.category)
                            const colorClass = getTransactionColor(transaction.type)
                            
                            return (
                              <div
                                key={transaction.id}
                                className="flex items-center justify-between p-4 border rounded-lg hover:bg-muted/50 transition-colors"
                              >
                                <div className="flex items-center gap-4">
                                  <div className={`p-2 rounded-full bg-muted ${colorClass}`}>
                                    <TransactionIcon className="h-5 w-5" />
                                  </div>
                                  <div>
                                    <div className="flex items-center gap-2 font-medium">
                                      <CategoryIcon className="h-4 w-4 text-muted-foreground" />
                                      {transaction.description}
                                    </div>
                                    <div className="text-sm text-muted-foreground">
                                      {formatDate(transaction.createdAt)}
                                    </div>
                                  </div>
                                </div>
                                <div className="text-right">
                                  <div className={`font-semibold ${colorClass}`}>
                                    {transaction.type === 'credit' ? '+' : '-'}
                                    {formatCurrency(transaction.amount)}
                                  </div>
                                  <div className="text-sm text-muted-foreground">
                                    Balance: {formatCurrency(transaction.balance)}
                                  </div>
                                </div>
                              </div>
                            )
                          })}
                        </div>
                      )}
                    </CardContent>
                  </Card>
                </div>
              ) : (
                <DigitalPassesTab />
              )}
            </>
          )}
        </div>
      </div>
    </div>
  )
}

// Digital Passes Tab Component
function DigitalPassesTab() {
  const { user } = useAuth()
  const [bookings, setBookings] = useState<any[]>([])
  const [loading, setLoading] = useState(true)
  const [generatingQR, setGeneratingQR] = useState<string | null>(null)

  useEffect(() => {
    if (user) {
      fetchBookings()
    }
  }, [user])

  const fetchBookings = async () => {
    try {
      setLoading(true)
      const response = await fetch(`/api/bookings?userId=${user?.id}`)
      if (response.ok) {
        const data = await response.json()
        setBookings(data.bookings || [])
      }
    } catch (error) {
      console.error('Failed to fetch bookings:', error)
    } finally {
      setLoading(false)
    }
  }

  const generateQRCode = async (bookingId: string) => {
    try {
      setGeneratingQR(bookingId)
      const response = await fetch('/api/qr-code', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bookingId,
          userId: user?.id
        }),
      })

      if (response.ok) {
        const data = await response.json()
        setBookings(prev => prev.map(booking => 
          booking.id === bookingId 
            ? { ...booking, qrCode: data.qrCode, qrCodeExpiry: data.qrCodeExpiry }
            : booking
        ))
      }
    } catch (error) {
      console.error('Failed to generate QR code:', error)
    } finally {
      setGeneratingQR(null)
    }
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'hotel': return '🏨'
      case 'tour': return '🚌'
      case 'activity': return '🎯'
      case 'transport': return '🚗'
      default: return '🎫'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short',
      year: 'numeric'
    })
  }

  const isQRCodeExpired = (expiryDate?: string) => {
    if (!expiryDate) return false
    return new Date() > new Date(expiryDate)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <QrCode className="h-5 w-5" />
            Your Digital Passes
          </CardTitle>
          <CardDescription>
            All your tickets and passes in one place - completely ticket-less!
          </CardDescription>
        </CardHeader>
      </Card>

      {loading ? (
        <div className="space-y-4">
          {Array.from({ length: 3 }).map((_, i) => (
            <Card key={i}>
              <CardHeader>
                <Skeleton className="h-6 w-3/4" />
                <Skeleton className="h-4 w-1/2" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-32 w-full" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : bookings.length === 0 ? (
        <Card>
          <CardContent className="text-center py-12">
            <Ticket className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
            <h3 className="text-lg font-semibold mb-2">No bookings yet</h3>
            <p className="text-muted-foreground mb-4">
              Start by exploring destinations and booking your first trip!
            </p>
            <Button asChild>
              <Link href="/listings">Browse Listings</Link>
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-4">
          {bookings.map((booking) => {
            const isExpired = isQRCodeExpired(booking.qrCodeExpiry)
            const hasValidQR = booking.qrCode && !isExpired && !booking.isQrCodeUsed
            
            return (
              <Card key={booking.id} className="overflow-hidden">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="flex items-center gap-2">
                        <span>{booking.bookingNumber}</span>
                        <Badge variant={booking.status === 'confirmed' ? 'default' : 'secondary'}>
                          {booking.status}
                        </Badge>
                      </CardTitle>
                      <CardDescription>
                        {booking.bookingItems?.map((item: any, index: number) => (
                          <span key={index}>
                            {getCategoryIcon(item.listing?.category)} {item.listing?.title}
                            {index < booking.bookingItems.length - 1 && ', '}
                          </span>
                        ))}
                      </CardDescription>
                    </div>
                    <div className="text-right">
                      <div className="text-xl font-bold text-primary">
                        ₹{booking.finalAmount?.toLocaleString('en-IN')}
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="border-t pt-4">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-2">
                        <QrCode className="h-5 w-5 text-primary" />
                        <span className="font-medium">Digital Pass</span>
                        {hasValidQR && (
                          <Badge variant="secondary" className="text-xs">
                            Active
                          </Badge>
                        )}
                      </div>
                      
                      {!hasValidQR && booking.status === 'confirmed' && (
                        <Button
                          size="sm"
                          onClick={() => generateQRCode(booking.id)}
                          disabled={generatingQR === booking.id}
                        >
                          {generatingQR === booking.id ? (
                            <RefreshCw className="h-4 w-4 animate-spin" />
                          ) : (
                            <QrCode className="h-4 w-4 mr-2" />
                          )}
                          Generate QR
                        </Button>
                      )}
                    </div>

                    {hasValidQR ? (
                      <div className="space-y-4">
                        <div className="flex justify-center">
                          <div className="p-4 bg-white rounded-lg border">
                            <img 
                              src={booking.qrCode} 
                              alt="QR Code" 
                              className="w-40 h-40"
                            />
                          </div>
                        </div>
                        
                        {booking.qrCodeExpiry && (
                          <div className="text-center text-sm text-muted-foreground">
                            Valid until {formatDate(booking.qrCodeExpiry)}
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="text-center py-6 text-muted-foreground">
                        <QrCode className="h-10 w-10 mx-auto mb-2 opacity-50" />
                        <p className="text-sm">
                          {booking.status !== 'confirmed' 
                            ? 'QR code will be available once booking is confirmed'
                            : isExpired 
                              ? 'QR code has expired'
                              : booking.isQrCodeUsed
                                ? 'QR code has been used'
                                : 'Generate QR code for check-in'
                          }
                        </p>
                      </div>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </div>
      )}
    </div>
  )
}