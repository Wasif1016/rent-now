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

    return NextResponse.json(
      {
        id: vendor.id,
        name: vendor.name,
        logo: vendor.logo,
        email: vendor.email,
        phone: vendor.phone,
        whatsappPhone: vendor.whatsappPhone,
        address: vendor.address,
        description: vendor.description,
        cityId: vendor.cityId,
        city: (vendor.metadata as any)?.city ?? null,
        establishedYear: (vendor.metadata as any)?.establishedYear ?? null,
      },
      { status: 200 },
    )
  } catch (error) {
    console.error('Error fetching vendor profile:', error)
    return NextResponse.json({ error: 'Failed to fetch vendor profile' }, { status: 500 })
  }
}

export async function PATCH(request: NextRequest) {
  try {
    const { user } = await getServerSession(request)

    if (!user) {
      return NextResponse.json({ error: 'Unauthorized' }, { status: 401 })
    }

    const vendor = await getOrCreateVendor(user)
    const body = await request.json()

    const metadata: any = {
      ...((vendor.metadata as any) || {}),
    }

    if (body.city !== undefined) metadata.city = body.city
    if (body.establishedYear !== undefined) metadata.establishedYear = body.establishedYear

    const updated = await prisma.vendor.update({
      where: { id: vendor.id },
      data: {
        name: body.companyName || undefined,
        address: body.companyAddress !== undefined ? body.companyAddress : undefined,
        phone: body.phoneNumber !== undefined ? body.phoneNumber : undefined,
        whatsappPhone: body.whatsappNumber !== undefined ? body.whatsappNumber : undefined,
        email: body.email ? body.email : (body.email === "" ? null : undefined),
        logo: body.logoUrl !== undefined ? body.logoUrl : undefined,
        description: body.description !== undefined ? body.description : undefined,
        cityId: body.cityId ? body.cityId : (body.cityId === "" ? null : undefined),
        metadata,
      },
    })

    return NextResponse.json(updated, { status: 200 })
  } catch (error: any) {
    console.error('Error updating vendor profile:', error)
    
    // Check for Prisma unique constraint errors
    if (error.code === 'P2002') {
      const field = error.meta?.target?.[0] || 'field'
      return NextResponse.json(
        { error: `This ${field} is already in use by another vendor.` },
        { status: 400 }
      )
    }

    return NextResponse.json(
      { error: 'Failed to update vendor profile. Please check your information and try again.' },
      { status: 500 }
    )
  }
}


