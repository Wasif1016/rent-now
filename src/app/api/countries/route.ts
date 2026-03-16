import { NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET() {
  try {
    const countries = await prisma.country.findMany({
      where: { isActive: true },
      orderBy: { name: 'asc' },
    })
    
    // If no countries exist, create Pakistan as default
    if (countries.length === 0) {
      const pakistan = await prisma.country.create({
        data: {
          name: 'Pakistan',
          slug: 'pakistan',
          code: 'PK',
          isActive: true
        }
      });
      return NextResponse.json([pakistan]);
    }

    return NextResponse.json(countries);
  } catch (error) {
    console.error('Error fetching countries:', error)
    return NextResponse.json(
      { error: 'Failed to fetch countries' },
      { status: 500 }
    )
  }
}
