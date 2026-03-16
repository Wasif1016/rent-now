import { NextRequest, NextResponse } from "next/server";
import { requireAdmin } from "@/lib/auth";
import { getAdminNotifications } from "@/lib/services/notification.service";

export async function GET(request: NextRequest) {
  try {
    await requireAdmin(request);
    const notifications = await getAdminNotifications();

    return NextResponse.json({ notifications });
  } catch (error) {
    console.error("Error fetching notifications:", error);
    return NextResponse.json({ error: "Failed to fetch notifications" }, { status: 500 });
  }
}
