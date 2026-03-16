import { NextRequest, NextResponse } from "next/server";
import { getServerSession } from "@/lib/auth";
import { getOrCreateVendor } from "@/lib/vendor";
import { getVendorNotifications } from "@/lib/services/notification.service";

export async function GET(request: NextRequest) {
  try {
    const { user } = await getServerSession(request);
    if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

    const vendor = await getOrCreateVendor(user);
    const notifications = await getVendorNotifications(vendor.id);

    return NextResponse.json({ notifications });
  } catch (error) {
    console.error("Error fetching notifications:", error);
    return NextResponse.json({ error: "Failed to fetch notifications" }, { status: 500 });
  }
}
