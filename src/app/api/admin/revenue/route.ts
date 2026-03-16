import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getRevenueStats } from "@/lib/services/stats.service";

export async function GET(request: NextRequest) {
  try {
    await requireAdmin(request);
    
    const { searchParams } = new URL(request.url);
    const period = (searchParams.get("period") || "year") as "year" | "month" | "all";
    
    const stats = await getRevenueStats(period);
    
    return NextResponse.json(stats);
  } catch (error: any) {
    console.error("Error fetching revenue stats:", error);
    return NextResponse.json(
      { error: error.message || "Failed to fetch revenue stats" },
      { status: 500 }
    );
  }
}
