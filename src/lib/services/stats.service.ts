import { prisma } from '@/lib/prisma'
import { RegistrationStatus } from '@prisma/client'

export async function getAdminStats() {
  const [
    totalBusinesses,
    notRegisteredCount,
    formSubmittedCount,
    accountCreatedCount,
    emailSentCount,
    activeCount,
    suspendedCount,
    activeVendors,
    totalVehicles,
    vehiclesByCity,
    totalRoutes,
    citiesCovered,
    vendorsWithoutVehicles,
    recentBusinesses,
    pendingVehiclesCount,
    recentBookings,
    revenueByMonth,
  ] = await Promise.all([
    // Total businesses
    prisma.vendor.count(),

    // Businesses by status - using individual counts instead of groupBy
    prisma.vendor.count({
      where: { registrationStatus: 'NOT_REGISTERED' },
    }),
    prisma.vendor.count({
      where: { registrationStatus: 'FORM_SUBMITTED' },
    }),
    prisma.vendor.count({
      where: { registrationStatus: 'ACCOUNT_CREATED' },
    }),
    prisma.vendor.count({
      where: { registrationStatus: 'EMAIL_SENT' },
    }),
    prisma.vendor.count({
      where: { registrationStatus: 'ACTIVE' },
    }),
    prisma.vendor.count({
      where: { registrationStatus: 'SUSPENDED' },
    }),

    // Active vendors
    prisma.vendor.count({
      where: {
        isActive: true,
        registrationStatus: 'ACTIVE',
      },
    }),

    // Total vehicles
    prisma.vehicle.count({
      where: {
        status: 'PUBLISHED',
        isAvailable: true,
      },
    }),

    // Vehicles by city (top 10)
    prisma.vehicle.groupBy({
      by: ['cityId'],
      where: {
        status: 'PUBLISHED',
        isAvailable: true,
      },
      _count: {
        _all: true,
      },
    }).then((results) => {
      // Sort by count descending and take top 10
      return results
        .sort((a, b) => (b._count._all || 0) - (a._count._all || 0))
        .slice(0, 10)
    }),

    // Total routes
    prisma.vendorRouteOffer.count({
      where: {
        isActive: true,
      },
    }),

    // Cities covered
    prisma.city.count({
      where: {
        vehicles: {
          some: {
            status: 'PUBLISHED',
            isAvailable: true,
          },
        },
      },
    }),

    // Vendors without vehicles
    prisma.vendor.findMany({
      where: {
        vehicles: {
          none: {},
        },
      },
      select: {
        id: true,
        name: true,
        email: true,
      },
      take: 10,
    }),

    // Recently added businesses (last 7 days)
    prisma.vendor.findMany({
      where: {
        createdAt: {
          gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
        },
      },
      orderBy: {
        createdAt: 'desc',
      },
      take: 10,
      select: {
        id: true,
        name: true,
        email: true,
        registrationStatus: true,
        createdAt: true,
      },
    }),

    // Pending vehicles count
    prisma.vehicle.count({
      where: {
        status: 'DRAFT',
      },
    }),

    // Recent bookings
    (prisma as any).booking?.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      include: {
        vehicle: { select: { title: true } },
        vendor: { select: { name: true } },
      }
    }) || Promise.resolve([]),

    // Revenue by month (last 6 months)
    (prisma as any).booking?.groupBy({
      by: ['createdAt'],
      where: {
        status: 'COMPLETED',
        createdAt: {
          gte: new Date(new Date().setMonth(new Date().getMonth() - 6))
        }
      },
      _sum: {
        totalAmount: true,
        platformFee: true,
      }
    }) || Promise.resolve([]),
  ])

  // Get city names for vehicles by city
  const cityIds = vehiclesByCity.map((v) => v.cityId)
  const cities = await prisma.city.findMany({
    where: {
      id: {
        in: cityIds,
      },
    },
    select: {
      id: true,
      name: true,
    },
  })

  const vehiclesByCityWithNames = vehiclesByCity.map((v) => {
    const city = cities.find((c) => c.id === v.cityId)
    return {
      cityName: city?.name || 'Unknown',
      count: v._count._all || 0,
    }
  })

  // Find cities with low supply (< 5 vehicles)
  const lowSupplyCities = await prisma.city.findMany({
    where: {
      vehicles: {
        some: {
          status: 'PUBLISHED',
          isAvailable: true,
        },
      },
    },
    include: {
      _count: {
        select: {
          vehicles: {
            where: {
              status: 'PUBLISHED',
              isAvailable: true,
            },
          },
        },
      },
    },
  })

  const lowSupply = lowSupplyCities
    .filter((c) => c._count.vehicles < 5)
    .map((c) => ({
      name: c.name,
      count: c._count.vehicles,
    }))

  // Format businesses by status
  const statusBreakdown: Record<string, number> = {
    NOT_REGISTERED: notRegisteredCount,
    FORM_SUBMITTED: formSubmittedCount,
    ACCOUNT_CREATED: accountCreatedCount,
    EMAIL_SENT: emailSentCount,
    ACTIVE: activeCount,
    SUSPENDED: suspendedCount,
  }

  return {
    totalBusinesses,
    businessesByStatus: statusBreakdown,
    activeVendors,
    totalVehicles,
    vehiclesByCity: vehiclesByCityWithNames,
    totalRoutes,
    citiesCovered,
    vendorsWithoutVehicles,
    lowSupplyCities: lowSupply,
    recentBusinesses,
    pendingVehiclesCount,
    recentBookings,
    revenueByMonth,
  }
}

export async function getRevenueStats(period: 'year' | 'month' | 'all' = 'year') {
  const now = new Date()
  const currentYear = now.getFullYear()
  
  const startOfYear = new Date(currentYear, 0, 1)
  const startOfLastYear = new Date(currentYear - 1, 0, 1)

  const [
    totalGmv,
    totalCommission,
    currentYearBookings,
    lastYearBookings,
    topAgencies,
  ] = await Promise.all([
    // Total GMV (all time confirmed/completed)
    prisma.booking.aggregate({
      where: { status: { in: ['CONFIRMED', 'COMPLETED'] } },
      _sum: { totalAmount: true }
    }),
    
    // Total Commission (all time)
    prisma.booking.aggregate({
      where: { status: { in: ['CONFIRMED', 'COMPLETED'] } },
      _sum: { commissionAmount: true }
    }),

    // Monthly GMV for current year
    prisma.booking.findMany({
      where: {
        status: { in: ['CONFIRMED', 'COMPLETED'] },
        createdAt: { gte: startOfYear }
      },
      select: {
        totalAmount: true,
        commissionAmount: true,
        createdAt: true,
      }
    }),

    // Monthly GMV for last year (for comparison)
    prisma.booking.findMany({
      where: {
        status: { in: ['CONFIRMED', 'COMPLETED'] },
        createdAt: { gte: startOfLastYear, lt: startOfYear }
      },
      select: {
        totalAmount: true,
        createdAt: true,
      }
    }),

    // Top Agencies by commission
    prisma.booking.groupBy({
      by: ['vendorId'],
      where: { status: { in: ['CONFIRMED', 'COMPLETED'] } },
      _sum: {
        totalAmount: true,
        commissionAmount: true,
      },
      orderBy: {
        _sum: {
          commissionAmount: 'desc'
        }
      },
      take: 5
    })
  ])

  // Process top agencies to include names
  const topAgenciesWithDetails = await Promise.all(
    topAgencies.map(async (a) => {
      const vendor = await prisma.vendor.findUnique({
        where: { id: a.vendorId },
        select: { name: true }
      })
      return {
        name: vendor?.name || 'Unknown',
        totalAmount: a._sum.totalAmount || 0,
        commissionAmount: a._sum.commissionAmount || 0,
      }
    })
  )

  // Format monthly data for chart
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const monthlyData = months.map((m, i) => {
    const monthBookings = currentYearBookings.filter(b => b.createdAt && b.createdAt.getMonth() === i)
    const gmv = monthBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0)
    const commission = monthBookings.reduce((sum, b) => sum + (b.commissionAmount || 0), 0)
    return { month: m, gmv, commission }
  })

  const currentYearGmv = currentYearBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0)
  const lastYearGmv = lastYearBookings.reduce((sum, b) => sum + (b.totalAmount || 0), 0)
  const growth = lastYearGmv > 0 ? ((currentYearGmv - lastYearGmv) / lastYearGmv) * 100 : 0

  return {
    totalGmv: totalGmv._sum.totalAmount || 0,
    totalCommission: totalCommission._sum.commissionAmount || 0,
    growth: growth.toFixed(1),
    monthlyData,
    topAgencies: topAgenciesWithDetails,
  }
}

