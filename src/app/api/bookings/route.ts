import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { sendBookingEmail, sendVendorBookingNotification } from '@/lib/email'

// ── Helpers ────────────────────────────────────────────────────────────────

/** Platform commission rate (8%) */
const PLATFORM_RATE = 0.08

/** 2-hour expiry window for pending bookings */
const EXPIRY_HOURS = 2

/** Generate a human-readable ref number: RNP-YYYYMMDD-XXXX */
function generateRefNumber(): string {
  const date = new Date()
  const datePart = date.toISOString().slice(0, 10).replace(/-/g, '')
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase()
  return `RNP-${datePart}-${rand}`
}

/** Derive the base amount from vehicle price based on rentalType */
function deriveBaseAmount(
  vehicle: {
    priceWithinCity?: number | null
    priceOutOfCity?: number | null
    priceSelfDrive?: number | null
  },
  rentalType?: string
): number | null {
  if (rentalType === 'within_city') return vehicle.priceWithinCity ?? null
  if (rentalType === 'out_of_city')  return vehicle.priceOutOfCity  ?? null
  if (rentalType === 'self_drive')   return vehicle.priceSelfDrive  ?? null
  // Fallback: pick the first available price
  return (
    vehicle.priceWithinCity ??
    vehicle.priceOutOfCity  ??
    vehicle.priceSelfDrive  ??
    null
  )
}

// ── POST /api/bookings ─────────────────────────────────────────────────────

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()

    const {
      vehicleId,
      vendorId,
      userName,
      userPhone,
      userEmail,
      bookingDate,
      message,
      // New fields (Batch 5)
      rentalType,     // "within_city" | "out_of_city" | "self_drive"
      driverOption,   // "WITH_DRIVER" | "WITHOUT_DRIVER" | "BOTH"
      startDateTime,
      endDateTime,
      advanceAmount,
      customerCnic,
    } = body

    if (!vehicleId || !vendorId || !userName || !userPhone) {
      return NextResponse.json(
        { error: 'Missing required fields: vehicleId, vendorId, userName, userPhone' },
        { status: 400 }
      )
    }

    // Fetch vehicle and vendor to calculate amounts and send notifications
    const vehicleData = await prisma.vehicle.findUnique({
      where: { id: vehicleId },
      include: {
        vendor: true
      }
    })

    if (!vehicleData) {
      return NextResponse.json({ error: 'Vehicle not found' }, { status: 404 })
    }

    // ── Amount calculations ──────────────────────────────────
    const baseAmount = deriveBaseAmount(vehicleData, rentalType)
    const rate       = vehicleData.commissionRate ?? PLATFORM_RATE
    const platformFee   = baseAmount ? Math.round(baseAmount * rate)           : null
    const totalAmount   = baseAmount ?? (body.totalAmount ?? null)
    // Legacy field kept for backward compat with existing code
    const commissionAmount = platformFee ?? (
      body.totalAmount ? Math.round(body.totalAmount * rate) : null
    )

    // ── Expiry: 2h from now for PENDING bookings ─────────────
    const expiresAt = new Date(Date.now() + EXPIRY_HOURS * 60 * 60 * 1000)

    // ── Create booking ───────────────────────────────────────
    const booking = await prisma.booking.create({
      data: {
        vehicleId,
        vendorId,
        userName,
        userPhone,
        userEmail,
        bookingDate:  bookingDate  ? new Date(bookingDate)  : undefined,
        startDateTime: startDateTime ? new Date(startDateTime) : undefined,
        endDateTime:   endDateTime   ? new Date(endDateTime)   : undefined,
        message,
        status:        'PENDING',
        // Amounts
        totalAmount,
        baseAmount,
        platformFee,
        commissionAmount,
        advanceAmount,
        // New fields
        refNumber:    generateRefNumber(),
        rentalType,
        driverOption,
        customerCnic,
        expiresAt,
      },
    })

    // ── Fire-and-forget email notification ───────────────────
    sendBookingEmail({
      vehicleId,
      vendorId,
      userName,
      userPhone,
      userEmail,
      bookingDate,
      message,
      totalAmount: totalAmount || undefined,
    }).catch(() => {})

    // Send notification to vendor
    if (vehicleData.vendor?.email) {
      sendVendorBookingNotification({
        vendorEmail: vehicleData.vendor.email,
        vendorName: vehicleData.vendor.name,
        customerName: userName,
        vehicleTitle: vehicleData.title,
        refNumber: booking.refNumber || booking.id,
      }).catch(() => {})
    }

    // Create in-app notification for vendor
    await prisma.notification.create({
      data: {
        vendorId: vendorId,
        type: 'BOOKING_REQUEST',
        title: `New Booking Request: ${vehicleData.title}`,
        message: `${userName} wants to book your ${vehicleData.title}. Ref: ${booking.refNumber}`,
        isRead: false,
      }
    }).catch(() => {})

    return NextResponse.json(booking, { status: 201 })
  } catch (error) {
    console.error('Error creating booking:', error)
    return NextResponse.json({ error: 'Failed to create booking' }, { status: 500 })
  }
}

// ── GET /api/bookings?vendorId=xxx ─────────────────────────────────────────
// Lightweight list for vendor dashboard (kept from original, no breaking changes)

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const vendorId = searchParams.get('vendorId')

    if (!vendorId) {
      return NextResponse.json({ error: 'vendorId required' }, { status: 400 })
    }

    const bookings = await prisma.booking.findMany({
      where:   { vendorId },
      orderBy: { createdAt: 'desc' },
      take:    50,
      select: {
        id:           true,
        refNumber:    true,
        status:       true,
        userName:     true,
        userPhone:    true,
        rentalType:   true,
        driverOption: true,
        baseAmount:   true,
        platformFee:  true,
        totalAmount:  true,
        advanceAmount: true,
        bookingDate:  true,
        startDateTime: true,
        endDateTime:   true,
        expiresAt:     true,
        createdAt:     true,
        vehicle: {
          select: { title: true, slug: true, images: true },
        },
      },
    })

    return NextResponse.json(bookings)
  } catch (error) {
    console.error('Error fetching bookings:', error)
    return NextResponse.json({ error: 'Failed to fetch bookings' }, { status: 500 })
  }
}
