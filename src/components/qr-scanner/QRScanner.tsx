'use client'

import { useState, useRef, useEffect } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Alert, AlertDescription } from '@/components/ui/alert'
import { Badge } from '@/components/ui/badge'
import { 
  QrCode, 
  Camera, 
  CameraOff, 
  CheckCircle, 
  XCircle,
  RefreshCw,
  Users,
  Calendar,
  DollarSign,
  MapPin
} from 'lucide-react'

interface BookingData {
  id: string
  bookingNumber: string
  user: {
    name: string
    email: string
    phone?: string
  }
  totalAmount: number
  currency: string
  checkInDate?: string
  checkOutDate?: string
  numberOfGuests: number
  services: {
    listingId: string
    listingName: string
    serviceDate: string
    quantity: number
  }[]
}

interface QRScannerProps {
  partnerId: string
  onScanSuccess?: (bookingData: BookingData) => void
}

export default function QRScanner({ partnerId, onScanSuccess }: QRScannerProps) {
  const [isScanning, setIsScanning] = useState(false)
  const [scannedData, setScannedData] = useState<BookingData | null>(null)
  const [scanResult, setScanResult] = useState<'success' | 'error' | null>(null)
  const [errorMessage, setErrorMessage] = useState('')
  const [processing, setProcessing] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  const startScanning = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' }
      })
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream
        streamRef.current = stream
      }
      
      setIsScanning(true)
      setScanResult(null)
      setScannedData(null)
      setErrorMessage('')
    } catch (error) {
      console.error('Error accessing camera:', error)
      setErrorMessage('Unable to access camera. Please check permissions.')
    }
  }

  const stopScanning = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop())
      streamRef.current = null
    }
    
    if (videoRef.current) {
      videoRef.current.srcObject = null
    }
    
    setIsScanning(false)
  }

  const simulateQRScan = () => {
    // Simulate QR code scanning with demo data
    const demoBookingData: BookingData = {
      id: 'booking-123',
      bookingNumber: 'TT12345678',
      user: {
        name: 'Rahul Sharma',
        email: 'rahul@example.com',
        phone: '+919876543210'
      },
      totalAmount: 8000,
      currency: 'INR',
      checkInDate: '2024-02-15',
      checkOutDate: '2024-02-17',
      numberOfGuests: 2,
      services: [
        {
          listingId: 'listing-1',
          listingName: 'Sea View Paradise Resort - Goa',
          serviceDate: '2024-02-15',
          quantity: 2
        }
      ]
    }

    setScannedData(demoBookingData)
    setScanResult('success')
    stopScanning()
    
    if (onScanSuccess) {
      onScanSuccess(demoBookingData)
    }
  }

  const validateAndProcessBooking = async (qrData: string) => {
    setProcessing(true)
    setErrorMessage('')

    try {
      const response = await fetch('/api/qr-code/validate', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          qrData,
          partnerId
        }),
      })

      const result = await response.json()

      if (response.ok && result.valid) {
        setScannedData(result.booking)
        setScanResult('success')
        stopScanning()
        
        if (onScanSuccess) {
          onScanSuccess(result.booking)
        }
      } else {
        setScanResult('error')
        setErrorMessage(result.error || 'Invalid QR code')
      }
    } catch (error) {
      setScanResult('error')
      setErrorMessage('Failed to validate QR code')
    } finally {
      setProcessing(false)
    }
  }

  const handleCheckIn = async () => {
    if (!scannedData) return

    setProcessing(true)

    try {
      const response = await fetch('/api/qr-code/validate', {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          bookingId: scannedData.id,
          partnerId,
          action: 'check-in'
        }),
      })

      if (response.ok) {
        setScanResult('success')
        // You could show a success message or update UI
      } else {
        const error = await response.json()
        setErrorMessage(error.error || 'Check-in failed')
      }
    } catch (error) {
      setErrorMessage('Failed to process check-in')
    } finally {
      setProcessing(false)
    }
  }

  const resetScanner = () => {
    setScannedData(null)
    setScanResult(null)
    setErrorMessage('')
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
      year: 'numeric'
    })
  }

  useEffect(() => {
    return () => {
      stopScanning()
    }
  }, [])

  return (
    <div className="w-full max-w-2xl mx-auto">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <QrCode className="h-5 w-5" />
            QR Code Scanner
          </CardTitle>
          <CardDescription>
            Scan customer QR codes for ticket-less check-in
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          {/* Scanner View */}
          {!scannedData ? (
            <div className="space-y-4">
              <div className="relative bg-black rounded-lg overflow-hidden" style={{ aspectRatio: '1' }}>
                {isScanning ? (
                  <>
                    <video
                      ref={videoRef}
                      autoPlay
                      playsInline
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 pointer-events-none">
                      <div className="absolute inset-4 border-2 border-white rounded-lg">
                        <div className="absolute top-0 left-1/4 w-1/2 h-8 border-t-4 border-l-4 border-r-4 border-white rounded-t-lg"></div>
                        <div className="absolute bottom-0 left-1/4 w-1/2 h-8 border-b-4 border-l-4 border-r-4 border-white rounded-b-lg"></div>
                      </div>
                    </div>
                    <Button
                      variant="destructive"
                      size="sm"
                      className="absolute top-4 right-4"
                      onClick={stopScanning}
                    >
                      <CameraOff className="h-4 w-4 mr-2" />
                      Stop
                    </Button>
                  </>
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center text-white">
                    <QrCode className="h-16 w-16 mb-4 opacity-50" />
                    <p className="text-lg font-medium mb-2">QR Code Scanner</p>
                    <p className="text-sm opacity-75 text-center px-8">
                      Position the QR code within the frame to scan
                    </p>
                  </div>
                )}
              </div>

              <div className="flex gap-4">
                {!isScanning ? (
                  <>
                    <Button onClick={startScanning} className="flex-1">
                      <Camera className="h-4 w-4 mr-2" />
                      Start Camera
                    </Button>
                    <Button variant="outline" onClick={simulateQRScan}>
                      Simulate Scan
                    </Button>
                  </>
                ) : (
                  <Button 
                    variant="outline" 
                    onClick={simulateQRScan}
                    className="w-full"
                    disabled={processing}
                  >
                    {processing ? (
                      <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                    ) : (
                      'Simulate Valid QR Code'
                    )}
                  </Button>
                )}
              </div>

              {errorMessage && (
                <Alert variant="destructive">
                  <XCircle className="h-4 w-4" />
                  <AlertDescription>{errorMessage}</AlertDescription>
                </Alert>
              )}
            </div>
          ) : (
            /* Booking Details */
            <div className="space-y-6">
              {scanResult === 'success' && (
                <Alert>
                  <CheckCircle className="h-4 w-4" />
                  <AlertDescription>
                    QR code scanned successfully! Booking details verified.
                  </AlertDescription>
                </Alert>
              )}

              <div className="border rounded-lg p-6 space-y-4">
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-lg font-semibold">{scannedData.bookingNumber}</h3>
                    <Badge variant="secondary" className="mt-1">
                      Valid Booking
                    </Badge>
                  </div>
                  <div className="text-right">
                    <div className="text-2xl font-bold text-primary">
                      {formatCurrency(scannedData.totalAmount)}
                    </div>
                    <div className="text-sm text-muted-foreground">
                      {scannedData.numberOfGuests} {scannedData.numberOfGuests === 1 ? 'Guest' : 'Guests'}
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="space-y-3">
                    <div className="flex items-center gap-2">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <div className="font-medium">{scannedData.user.name}</div>
                        <div className="text-sm text-muted-foreground">{scannedData.user.email}</div>
                        {scannedData.user.phone && (
                          <div className="text-sm text-muted-foreground">{scannedData.user.phone}</div>
                        )}
                      </div>
                    </div>

                    {scannedData.checkInDate && scannedData.checkOutDate && (
                      <div className="flex items-center gap-2">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <div className="font-medium">Stay Duration</div>
                          <div className="text-sm text-muted-foreground">
                            {formatDate(scannedData.checkInDate)} - {formatDate(scannedData.checkOutDate)}
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3">
                    <h4 className="font-medium">Booked Services:</h4>
                    {scannedData.services.map((service, index) => (
                      <div key={index} className="flex items-center gap-2 text-sm">
                        <MapPin className="h-4 w-4 text-muted-foreground" />
                        <div>
                          <div className="font-medium">{service.listingName}</div>
                          <div className="text-muted-foreground">
                            {service.quantity} {service.quantity === 1 ? 'guest' : 'guests'} • {formatDate(service.serviceDate)}
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-4">
                <Button 
                  onClick={handleCheckIn}
                  disabled={processing}
                  className="flex-1"
                >
                  {processing ? (
                    <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                  ) : (
                    <CheckCircle className="h-4 w-4 mr-2" />
                  )}
                  Process Check-in
                </Button>
                <Button 
                  variant="outline" 
                  onClick={resetScanner}
                  disabled={processing}
                >
                  Scan Another
                </Button>
              </div>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}