import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from '@/lib/auth'
import { getOrCreateVendor } from '@/lib/vendor'

export async function GET(request: NextRequest) {
  try {
    const { user } = await getServerSession(request)

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const vendor = await getOrCreateVendor(user)

    // Fetch all completed bookings for this vendor
    const bookings = await prisma.booking.findMany({
      where: { 
        vendorId: vendor.id,
        status: 'COMPLETED'
      },
      include: {
        vehicle: true
      },
      orderBy: { createdAt: 'desc' }
    })

    const stats = bookings.reduce((acc, b) => {
      const gross = b.totalAmount || 0
      const fee = b.platformFee || 0
      const net = gross - fee
      
      acc.gross += gross
      acc.fee += fee
      acc.net += net
      acc.paidCount += 1
      return acc
    }, { gross: 0, fee: 0, net: 0, paidCount: 0 })

    const transactions = bookings.map(b => ({
      id: b.id,
      refNumber: b.refNumber || b.id.slice(0, 8),
      vehicle: b.vehicle.title,
      customer: b.userName,
      dates: b.startDateTime ? `${b.startDateTime.toLocaleDateString()} - ${b.endDateTime?.toLocaleDateString()}` : 'N/A',
      grossAmount: b.totalAmount || 0,
      feeAmount: b.platformFee || 0,
      netAmount: (b.totalAmount || 0) - (b.platformFee || 0),
      status: 'PAID'
    }))

    return NextResponse.json({
      transactions,
      stats
    }, { status: 200 })
  } catch (error) {
    console.error('Error fetching earnings:', error)
    return NextResponse.json({ error: 'Failed to fetch earnings' }, { status: 500 })
  }
}
