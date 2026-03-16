import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from '@/lib/auth'
import { getOrCreateVendor } from '@/lib/vendor'
import { updateBookingStatus } from '@/lib/data'

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params
    const { user } = await getServerSession(request)

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const vendor = await getOrCreateVendor(user)
    const body = await request.json()
    const { status, totalAmount } = body

    // Verify booking belongs to this vendor
    const booking = await prisma.booking.findUnique({
      where: { id },
    })

    if (!booking || booking.vendorId !== vendor.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 })
    }

    const updated = await updateBookingStatus(id, status, totalAmount)

    return NextResponse.json(updated, { status: 200 })
  } catch (error) {
    console.error('Error updating booking:', error)
    return NextResponse.json(
      { error: 'Failed to update booking' },
      { status: 500 }
    )
  }
}
