import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET(request: NextRequest) {
  try {
    await requireAdmin(request);
    const cities = await prisma.city.findMany({
      include: {
        _count: {
          select: { vehicles: true }
        }
      },
      orderBy: { name: 'asc' }
    });
    return NextResponse.json(cities);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    await requireAdmin(request);
    const body = await request.json();
    const { name, slug, province, countryId, isActive } = body;

    if (!name || !slug || !countryId) {
      return NextResponse.json({ error: "Name, slug and countryId are required" }, { status: 400 });
    }

    const city = await prisma.city.create({
      data: {
        name,
        slug,
        province,
        countryId,
        isActive: isActive !== undefined ? isActive : true,
      }
    });

    return NextResponse.json(city);
  } catch (error: any) {
    console.error("Error creating city:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
