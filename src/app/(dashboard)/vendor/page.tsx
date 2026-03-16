"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/auth-context";
import {
  Car, CalendarCheck, ArrowRight, TrendingUp, TrendingDown,
  Eye, Plus, Wallet, Map, Bell,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ── Types ─────────────────────────────────────────────────────
interface DashboardData {
  stats: {
    monthlyRevenue: number;
    revenueDelta: number;
    totalBookings: number;
    bookingsDelta: number;
    activeVehicles: number;
    pendingVehicles: number;
    profileViews: number;
    viewsDelta: number;
  };
  recentActivities: Array<{
    id: string;
    type: "booking" | "view" | "vehicle";
    title: string;
    sub: string;
    time: string;
    status?: string;
  }>;
  pendingRequests: Array<{
    id: string;
    refNumber: string;
    vehicle: string;
    customer: string;
    phone: string;
    dates: string;
    duration: string;
    driver: string;
    totalAmount: number;
  }>;
}

// ── Components ────────────────────────────────────────────────

function StatCard({
  label, value, iconText, subDelta, subText, subColor, isLime = false
}: {
  label: string;
  value: string;
  iconText: string;
  subDelta?: string;
  subText: string;
  subColor?: string;
  isLime?: boolean;
}) {
  return (
    <div className="bg-[#17190e] border border-white/06 rounded-[18px] p-[20px_22px] transition-all hover:border-white/10 group">
      <div className="text-[11px] font-bold text-white/45 uppercase tracking-[0.1em] mb-[10px] flex items-center gap-[7px]">
        <span className="text-[14px]">{iconText}</span>
        {label}
      </div>
      <div className={cn(
        "text-[32px] font-black tracking-[-0.04em] leading-none",
        isLime ? "text-lime" : "text-white"
      )}>
        {value}
      </div>
      <div className="text-[12px] text-white/45 mt-[6px] flex items-center gap-[5px]">
        {subDelta && (
          <span className={cn(
            "text-[11px] font-bold px-[7px] py-[2px] rounded-full",
            subDelta.startsWith("+") ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
          )}>
            {subDelta}
          </span>
        )}
        <span style={subColor ? { color: subColor } : {}}>{subText}</span>
      </div>
    </div>
  );
}

function QuickAction({ label, iconText, href }: { label: string; iconText: string; href: string }) {
  return (
    <Link href={href} className="bg-[#17190e] border border-white/06 rounded-[18px] p-[18px] text-center cursor-pointer transition-all hover:border-lime/25 hover:bg-lime/5 hover:-translate-y-[2px]">
      <div className="text-[28px] mb-[8px]">{iconText}</div>
      <div className="text-[12px] font-semibold text-white/70">{label}</div>
    </Link>
  );
}

function EarningsChart() {
  const [period, setPeriod] = useState<"week" | "month">("week");

  const weekBars = [
    { day: "Mon", height: "45%", val: "8.2K" },
    { day: "Tue", height: "70%", val: "14.5K" },
    { day: "Wed", height: "30%", val: "6.1K" },
    { day: "Thu", height: "88%", val: "18.4K" },
    { day: "Fri", height: "60%", val: "12.2K" },
    { day: "Sat", height: "95%", val: "19.8K" },
    { day: "Sun", height: "50%", val: "10.5K" },
  ];

  const monthBars = [
    { day: "W1", height: "60%", val: "42.5K" },
    { day: "W2", height: "85%", val: "58.2K" },
    { day: "W3", height: "40%", val: "31.4K" },
    { day: "W4", height: "92%", val: "64.8K" },
  ];

  const bars = period === "week" ? weekBars : monthBars;
  const total = period === "week" ? "PKR 84,200" : "PKR 196,900";
  const subLabel = period === "week" ? "Revenue — This Week" : "Revenue — March 2026";

  return (
    <div className="bg-[#17190e] border border-white/06 rounded-[18px] p-[20px_22px]">
      <div className="flex justify-between items-center mb-[20px]">
        <div>
          <div className="text-[36px] font-black tracking-[-0.04em] text-lime">{total}</div>
          <div className="text-[12px] text-white/20 mt-[3px]">{subLabel}</div>
        </div>
        <div className="flex gap-[2px] bg-[#1e2012] rounded-[10px] p-[4px]">
          <button
            onClick={() => setPeriod("week")}
            className={cn(
              "px-[14px] py-[6px] rounded-[8px] text-[12px] font-semibold transition-all",
              period === "week" ? "bg-[#111209] text-white shadow-lg" : "text-white/45 hover:text-white"
            )}
          >
            Week
          </button>
          <button
            onClick={() => setPeriod("month")}
            className={cn(
              "px-[14px] py-[6px] rounded-[8px] text-[12px] font-semibold transition-all",
              period === "month" ? "bg-[#111209] text-white shadow-lg" : "text-white/45 hover:text-white"
            )}
          >
            Month
          </button>
        </div>
      </div>
      <div className="flex items-end gap-[8px] h-[120px]">
        {bars.map((bar, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-[6px] group relative">
            <div
              className="w-full rounded-t-[5px] bg-gradient-to-b from-lime to-lime/10 border-t-2 border-lime transition-all duration-500 ease-out cursor-pointer relative"
              style={{ height: bar.height }}
            >
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 text-[10px] font-bold text-lime whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity">
                PKR {bar.val}
              </div>
            </div>
            <div className="text-[10px] text-white/20">{bar.day}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

// ── Main Page ────────────────────────────────────────────────

export default function VendorDashboard() {
  const { session, loading: authLoading, user } = useAuth();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [vendorName, setVendorName] = useState("");
  const [data, setData] = useState<DashboardData | null>(null);

  // Redirect if not vendor
  useEffect(() => {
    if (!authLoading && user?.user_metadata?.role === "admin") {
      router.push("/admin");
    }
  }, [user, authLoading, router]);

  useEffect(() => {
    if (authLoading || !session) return;

    const load = async () => {
      try {
        const headers = { Authorization: `Bearer ${session.access_token}` };
        const [profRes, dashRes] = await Promise.all([
          fetch("/api/vendor/profile", { headers }),
          fetch("/api/vendor/dashboard", { headers }),
        ]);

        if (profRes.ok) {
          const p = await profRes.json();
          if (p.name) setVendorName(p.name);
        }

        if (dashRes.ok) {
          const d = await dashRes.json();
          setData({
            stats: d.stats,
            recentActivities: d.recentActivities,
            pendingRequests: d.pendingRequests
          });
        }
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    load();
  }, [authLoading, session]);

  const handleBookingAction = async (id: string, action: "CONFIRMED" | "CANCELLED") => {
    if (!session) return;
    try {
      const res = await fetch(`/api/vendor/bookings/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ status: action }),
      });
      if (res.ok) {
        // Refresh data
        const headers = { Authorization: `Bearer ${session.access_token}` };
        const dashRes = await fetch("/api/vendor/dashboard", { headers });
        if (dashRes.ok) {
          const d = await dashRes.json();
          setData(d);
        }
      }
    } catch (err) {
      console.error(err);
    }
  };

  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";

  if (loading) {
    return (
      <div className="p-8 animate-pulse">
        <div className="h-8 w-64 bg-white/06 rounded-lg mb-8" />
        <div className="grid grid-cols-4 gap-4 mb-8">
          {[...Array(4)].map((_, i) => <div key={i} className="h-32 bg-white/06 rounded-[18px]" />)}
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div className="h-64 bg-white/06 rounded-[18px]" />
          <div className="h-64 bg-white/06 rounded-[18px]" />
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-[24px] font-black tracking-tight text-white">
            {greeting}, {vendorName.split(" ")[0] || "there"} 👋
          </h2>
          <p className="text-[14px] text-white/45 mt-1 font-medium">
            Here's what's happening with your fleet today.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 rounded-full border-[1.5px] border-white/10 text-[13px] font-bold text-white/70 hover:border-white/20 transition-all">
            Download Report
          </button>
          <Link href="/vendor/vehicles/new" className="px-5 py-2.5 rounded-full bg-lime text-ink text-[13px] font-bold hover:bg-[#d4ff1a] hover:shadow-[0_6px_20px_rgba(200,255,0,0.28)] transition-all">
            + Add Vehicle
          </Link>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[14px]">
        <StatCard
          label="Monthly Revenue"
          value={`PKR ${data?.stats.monthlyRevenue.toLocaleString()}`}
          iconText="💰"
          subDelta={`+${data?.stats.revenueDelta}%`}
          subText="vs last month"
          isLime
        />
        <StatCard
          label="Total Bookings"
          value={data?.stats.totalBookings.toString() || "0"}
          iconText="📋"
          subDelta={`+${data?.stats.bookingsDelta}`}
          subText="this week"
        />
        <StatCard
          label="Active Vehicles"
          value={data?.stats.activeVehicles.toString() || "0"}
          iconText="🚗"
          subText={`${data?.stats.pendingVehicles} pending review`}
          subColor="#f59e0b"
        />
        <StatCard
          label="Profile Views"
          value={data?.stats.profileViews.toLocaleString() || "0"}
          iconText="👁️"
          subDelta={`+${data?.stats.viewsDelta}%`}
          subText="this week"
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-[12px]">
        <QuickAction label="Add Vehicle" iconText="🚗" href="/vendor/vehicles/new" />
        <QuickAction label="View Bookings" iconText="📋" href="/vendor/bookings" />
        <QuickAction label="Manage Calendar" iconText="📅" href="/vendor/vehicles/calendar" />
        <QuickAction label="View Earnings" iconText="💰" href="/vendor/earnings" />
      </div>

      {/* Middle Grid */}
      <div className="grid grid-cols-1 gap-6">

        {/* Earnings Chart */}
        <div>
          <EarningsChart />
        </div>

      </div>

      {/* Pending Requests */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h3 className="text-[16px] font-extrabold tracking-tight">Pending Booking Requests</h3>
            <span className="text-[11px] font-bold bg-red-500/10 text-red-500 px-[8px] py-[2px] rounded-full">
              {data?.pendingRequests.length} new
            </span>
          </div>
          <Link href="/vendor/bookings" className="text-[13px] text-lime font-medium hover:underline">View all</Link>
        </div>

        {data?.pendingRequests.map((req) => (
          <div key={req.id} className="bg-[#17190e] border border-lime/20 bg-lime/[0.03] rounded-[18px] p-5 hover:border-lime/30 transition-all space-y-4">
            <div className="flex items-start justify-between">
              <div>
                <div className="text-[15px] font-black tracking-tight">{req.vehicle}</div>
                <div className="text-[11px] text-white/20 mt-0.5">#{req.refNumber}</div>
              </div>
              <span className="bg-amber-500/10 text-amber-500 text-[11px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 before:w-1.5 before:h-1.5 before:rounded-full before:bg-amber-500">
                New Request
              </span>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-white/05 border border-white/10 flex items-center justify-center text-base">👤</div>
              <div>
                <div className="text-[14px] font-bold">{req.customer}</div>
                <div className="text-[12px] text-white/45">{req.phone}</div>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 p-4 bg-[#1e2012] rounded-[10px]">
              <div>
                <div className="text-[10px] text-white/20 uppercase tracking-wider">Dates</div>
                <div className="text-[13px] font-semibold">{req.dates}</div>
              </div>
              <div>
                <div className="text-[10px] text-white/20 uppercase tracking-wider">Duration</div>
                <div className="text-[13px] font-semibold">{req.duration}</div>
              </div>
              <div>
                <div className="text-[10px] text-white/20 uppercase tracking-wider">Driver</div>
                <div className="text-[13px] font-semibold">{req.driver}</div>
              </div>
              <div>
                <div className="text-[10px] text-white/20 uppercase tracking-wider">Total Value</div>
                <div className="text-[13px] font-semibold text-lime">PKR {req.totalAmount.toLocaleString()}</div>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-1">
              <button
                onClick={() => handleBookingAction(req.id, "CONFIRMED")}
                className="px-5 py-2.5 rounded-full bg-lime text-ink text-[12px] font-bold hover:bg-[#d4ff1a] transition-all"
              >
                ✓ Accept Booking
              </button>
              <button
                onClick={() => handleBookingAction(req.id, "CANCELLED")}
                className="px-5 py-2.5 rounded-full bg-red-500/10 text-red-500 border border-red-500/20 text-[12px] font-bold hover:bg-red-500/20 transition-all"
              >
                ✗ Decline
              </button>
              <a
                href={`https://wa.me/${req.phone.replace(/\D/g, "")}`}
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-2.5 rounded-full border border-white/10 text-[12px] font-bold text-white/70 hover:border-white/20 transition-all"
              >
                💬 WhatsApp Customer
              </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
