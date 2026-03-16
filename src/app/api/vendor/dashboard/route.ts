import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getServerSession } from '@/lib/auth'
import { getOrCreateVendor } from '@/lib/vendor'

export async function GET(request: NextRequest) {
  try {
    const { user } = await getServerSession(request)

    if (!user) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      )
    }

    const vendor = await getOrCreateVendor(user)
    
    // Check if profile is complete (all mandatory fields)
    const profileComplete = !!(
      vendor.name &&
      vendor.address &&
      (vendor.metadata as any)?.city &&
      vendor.phone &&
      vendor.whatsappPhone &&
      vendor.email &&
      vendor.logo
    )

    // Check if vendor has at least one vehicle
    const vehicleCount = await prisma.vehicle.count({
      where: { vendorId: vendor.id },
    })
    const hasVehicles = vehicleCount > 0

    // Check if vendor has at least one route
    const routeCount = await prisma.vendorRouteOffer.count({
      where: { vendorId: vendor.id },
    })
    const hasRoutes = routeCount > 0

    // Fetch stats
    const [
      activeVehicles,
      pendingVehicles,
      totalBookings,
      recentBookings,
      recentVehicles,
      pendingRequests,
    ] = await Promise.all([
      prisma.vehicle.count({ where: { vendorId: vendor.id, status: "PUBLISHED" } }),
      prisma.vehicle.count({ where: { vendorId: vendor.id, status: "DRAFT" } }),
      prisma.booking.count({ where: { vendorId: vendor.id } }),
      prisma.booking.findMany({
        where: { vendorId: vendor.id },
        orderBy: { createdAt: "desc" },
        take: 5,
        include: { vehicle: true },
      }),
      prisma.vehicle.findMany({
        where: { vendorId: vendor.id },
        orderBy: { createdAt: "desc" },
        take: 3,
      }),
      prisma.booking.findMany({
        where: { vendorId: vendor.id, status: "PENDING" },
        orderBy: { createdAt: "desc" },
        take: 5,
        include: { vehicle: true },
      }),
    ]);

    // Calculate revenue (completed bookings)
    const revenueData = await prisma.booking.aggregate({
      where: { vendorId: vendor.id, status: "COMPLETED" },
      _sum: { totalAmount: true },
    });

    // Profile views (sum of views across all vehicles)
    const viewsData = await prisma.vehicle.aggregate({
      where: { vendorId: vendor.id },
      _sum: { views: true },
    });

    // Map recent activities
    const recentActivities = [
      ...recentBookings.map(b => ({
        id: b.id,
        type: "booking" as const,
        title: `New Booking: ${b.refNumber || b.id.slice(0, 8)}`,
        sub: `${b.userName} • ${b.vehicle.title}`,
        time: b.createdAt ? b.createdAt.toISOString() : new Date().toISOString(),
        status: b.status,
      })),
      ...recentVehicles.map(v => ({
        id: v.id,
        type: "vehicle" as const,
        title: "Vehicle Updated",
        sub: v.title,
        time: v.updatedAt ? v.updatedAt.toISOString() : new Date().toISOString(),
      })),
    ].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()).slice(0, 5);

    // Calculate progress: Profile 33%, Vehicles 33%, Routes 34%
    let progress = 0
    if (profileComplete) progress += 33
    if (hasVehicles) progress += 33
    if (hasRoutes) progress += 34

    return NextResponse.json({
      profileComplete,
      hasVehicles,
      hasRoutes,
      progress,
      stats: {
        monthlyRevenue: revenueData._sum.totalAmount || 0,
        revenueDelta: 0, // Mock for now
        totalBookings,
        bookingsDelta: 0, // Mock for now
        activeVehicles,
        pendingVehicles,
        profileViews: viewsData._sum.views || 0,
        viewsDelta: 0, // Mock for now
      },
      recentActivities,
      pendingRequests: pendingRequests.map(b => ({
        id: b.id,
        refNumber: b.refNumber || b.id.slice(0, 8),
        vehicle: b.vehicle.title,
        customer: b.userName,
        phone: b.userPhone,
        dates: b.startDateTime ? `${b.startDateTime.toLocaleDateString()} - ${b.endDateTime?.toLocaleDateString()}` : "N/A",
        duration: "N/A", // Could calculate if dates exist
        driver: b.driverOption || "N/A",
        totalAmount: b.totalAmount || 0,
      })),
    }, { status: 200 })
  } catch (error) {
    console.error('Error fetching dashboard progress:', error)
    return NextResponse.json(
      { error: 'Failed to fetch dashboard progress' },
      { status: 500 }
    )
  }
}

