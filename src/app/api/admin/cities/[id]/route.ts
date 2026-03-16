import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin(request);
    const { id } = await params;
    const body = await request.json();
    const { name, slug, province, countryId, isActive } = body;

    const city = await prisma.city.update({
      where: { id },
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
    console.error("Error updating city:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    await requireAdmin(request);
    const { id } = await params;

    // Check if city has vehicles
    const vehiclesCount = await prisma.vehicle.count({
      where: { cityId: id }
    });

    if (vehiclesCount > 0) {
      return NextResponse.json(
        { error: "Cannot delete city that has vehicles associated with it." },
        { status: 400 }
      );
    }

    await prisma.city.delete({
      where: { id }
    });

    return NextResponse.json({ success: true });
  } catch (error: any) {
    console.error("Error deleting city:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
