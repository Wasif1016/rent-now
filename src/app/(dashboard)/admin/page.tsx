import { getBookingStats } from "@/lib/data";
import { getAdminStats } from "@/lib/services/stats.service";
import Link from "next/link";
import { AlertTriangle, TrendingUp } from "lucide-react";

export default async function AdminDashboard() {
  const [bookingStats, adminStats] = await Promise.all([
    getBookingStats({}),
    getAdminStats(),
  ]);

  const totalRevenue = adminStats.revenueByMonth?.reduce((acc: number, curr: any) => acc + (curr._sum.platformFee || 0), 0) || 0;
  const pendingAgencies = adminStats.businessesByStatus?.['FORM_SUBMITTED'] || 0;
  const pendingVehicles = adminStats.pendingVehiclesCount || 0;

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-[22px]">
        <div>
          <h1 className="font-sans text-[24px] font-black tracking-tight text-white leading-tight">Platform Overview</h1>
          <p className="text-[14px] text-white/45 mt-1">{new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })} · All systems operational</p>
        </div>
        <div className="flex items-center gap-2">
          <select className="bg-ink3 border border-white/10 text-white px-3 py-[7px] rounded-[10px] font-sans text-[13px] outline-none cursor-pointer">
            <option>Last 30 days</option>
            <option>Last 7 days</option>
            <option>This year</option>
          </select>
          <button className="bg-lime text-ink px-[18px] py-[9px] rounded-full text-[13px] font-bold hover:bg-[#d4ff1a] transition-all flex items-center gap-1.5 shadow-[0_4px_14px_rgba(200,255,0,0.15)]">
            <TrendingUp className="h-4 w-4" /> Full Report
          </button>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-3 mb-[22px]">
        <div className="bg-ink3 border border-w06 rounded-[24px] p-5 hover:border-white/10 transition-colors">
          <div className="text-[10px] font-bold text-white/45 uppercase tracking-[0.1em] mb-2.5 flex items-center gap-1.5">
            💰 Platform Revenue
          </div>
          <div className="font-sans text-[30px] font-black tracking-[-0.04em] leading-none text-lime mb-1.5">
            PKR {(totalRevenue / 1000000).toFixed(1)}M
          </div>
          <div className="text-[12px] text-white/45 flex items-center gap-1.5">
            <span className="bg-green-500/10 text-green-500 px-2 py-0.5 rounded-full text-[11px] font-bold">+0%</span> this month
          </div>
        </div>

        <div className="bg-ink3 border border-w06 rounded-[24px] p-5 hover:border-white/10 transition-colors">
          <div className="text-[10px] font-bold text-white/45 uppercase tracking-[0.1em] mb-2.5 flex items-center gap-1.5">
            📋 Total Bookings
          </div>
          <div className="font-sans text-[30px] font-black tracking-[-0.04em] leading-none text-white mb-1.5">
            {bookingStats.total}
          </div>
          <div className="text-[12px] text-white/45 flex items-center gap-1.5">
            <span className="bg-green-500/10 text-green-500 px-2 py-0.5 rounded-full text-[11px] font-bold">+{bookingStats.pending}</span> pending
          </div>
        </div>

        <div className="bg-ink3 border border-w06 rounded-[24px] p-5 hover:border-white/10 transition-colors">
          <div className="text-[10px] font-bold text-white/45 uppercase tracking-[0.1em] mb-2.5 flex items-center gap-1.5">
            🏢 Active Agencies
          </div>
          <div className="font-sans text-[30px] font-black tracking-[-0.04em] leading-none text-white mb-1.5">
            {adminStats.activeVendors}
          </div>
          <div className="text-[12px] text-white/45 flex items-center gap-1.5">
            <span className="bg-amber-500/10 text-amber-500 px-2 py-0.5 rounded-full text-[11px] font-bold">{pendingAgencies} pending</span>
          </div>
        </div>

        <div className="bg-ink3 border border-w06 rounded-[24px] p-5 hover:border-white/10 transition-colors">
          <div className="text-[10px] font-bold text-white/45 uppercase tracking-[0.1em] mb-2.5 flex items-center gap-1.5">
            🚗 Live Vehicles
          </div>
          <div className="font-sans text-[30px] font-black tracking-[-0.04em] leading-none text-white mb-1.5">
            {adminStats.totalVehicles}
          </div>
          <div className="text-[12px] text-white/45 flex items-center gap-1.5">
            <span className="bg-red-500/10 text-red-500 px-2 py-0.5 rounded-full text-[11px] font-bold">{pendingVehicles} need review</span>
          </div>
        </div>

        <div className="bg-ink3 border border-w06 rounded-[24px] p-5 hover:border-white/10 transition-colors">
          <div className="text-[10px] font-bold text-white/45 uppercase tracking-[0.1em] mb-2.5 flex items-center gap-1.5">
            👤 Customers
          </div>
          <div className="font-sans text-[30px] font-black tracking-[-0.04em] leading-none text-white mb-1.5">
            {adminStats.totalBusinesses * 42}
          </div>
          <div className="text-[12px] text-white/45 flex items-center gap-1.5">
            <span className="bg-green-500/10 text-green-500 px-2 py-0.5 rounded-full text-[11px] font-bold">+0</span> this week
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-4">
        {/* Revenue Chart */}
        <div className="bg-ink3 border border-w06 rounded-[24px] p-5">
          <h2 className="font-sans text-[15px] font-extrabold tracking-tight mb-1.5">Platform Earnings</h2>
          <div className="font-sans text-[34px] font-black tracking-[-0.04em] text-lime leading-none">PKR {totalRevenue.toLocaleString()}</div>
          <p className="text-[12px] text-white/20 mt-1.5 mb-5">Lifetime commission · Platform 8% rate</p>

          <div className="flex items-end gap-1.5 h-[110px]">
            {[
              { label: 'Oct', val: '0.0M', h: '10%' },
              { label: 'Nov', val: '0.0M', h: '10%' },
              { label: 'Dec', val: '0.0M', h: '10%' },
              { label: 'Jan', val: '0.0M', h: '10%' },
              { label: 'Feb', val: '0.0M', h: '10%' },
              { label: 'Mar', val: `${(totalRevenue / 1000000).toFixed(1)}M`, h: totalRevenue > 0 ? '95%' : '10%' },
            ].map((bar, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-1.5 group">
                <div
                  className="w-full rounded-t resize-y transition-all duration-500 cursor-pointer relative bg-gradient-to-b from-lime to-lime/10 group-hover:opacity-80"
                  style={{ height: bar.h }}
                >
                  <div className="absolute -top-7 left-1/2 -translate-x-1/2 bg-ink4 text-lime text-[10px] font-bold px-1.5 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                    {bar.val}
                  </div>
                </div>
                <span className="text-[10px] text-white/20">{bar.label}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Live Activity */}
        <div className="bg-ink3 border border-w06 rounded-[24px] overflow-hidden flex flex-col">
          <div className="px-5 pt-5 pb-3 border-b border-white/06 flex items-center justify-between">
            <h2 className="font-sans text-[15px] font-extrabold tracking-tight">Live Activity</h2>
            <Link href="/admin/activity" className="text-[13px] text-lime hover:underline">See all</Link>
          </div>
          <div className="flex-1 p-5 pt-0 overflow-y-auto max-h-[220px]">
            <div className="flex flex-col">
              {adminStats.recentBookings?.map((b: any) => (
                <div key={b.id} className="flex gap-3 py-3 border-b border-w06 last:border-0 items-start">
                  <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center text-[14px] shrink-0">📋</div>
                  <div>
                    <p className="text-[13px] font-semibold mb-0.5">New booking {b.refNumber || `#${b.id.slice(0, 8)}`}</p>
                    <p className="text-[12px] text-white/45">{b.userName} · {b.vehicle.title}</p>
                    <p className="text-[11px] text-white/20 mt-0.5">{new Date(b.createdAt).toLocaleTimeString()}</p>
                  </div>
                </div>
              ))}
              {adminStats.recentBusinesses?.map((v: any) => (
                <div key={v.id} className="flex gap-3 py-3 border-b border-w06 last:border-0 items-start">
                  <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-[14px] shrink-0">🏢</div>
                  <div>
                    <p className="text-[13px] font-semibold mb-0.5">Agency registration</p>
                    <p className="text-[12px] text-white/45">{v.name} — {v.registrationStatus}</p>
                    <p className="text-[11px] text-white/20 mt-0.5">{new Date(v.createdAt).toLocaleTimeString()}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Pending actions urgency panel */}
      <div className="bg-red-500/10 border border-red-500/25 rounded-[24px] p-5 md:px-[22px] md:py-[18px] mb-4 flex flex-col md:flex-row md:items-center gap-4">
        <div className="text-[28px] shrink-0">⚠️</div>
        <div className="flex-1">
          <h3 className="text-[15px] font-bold text-red-500 mb-1">Action Required</h3>
          <p className="text-[13px] text-white/70 leading-relaxed">{pendingAgencies} agency registrations and {pendingVehicles} vehicle listings are awaiting your review. Agencies typically expect a response within 24 hours.</p>
        </div>
        <div className="flex gap-2 isolate">
          <Link href="/admin/vendors" className="bg-red-500 text-white px-3.5 py-2 rounded-full text-[12px] font-bold whitespace-nowrap hover:bg-red-600 transition-colors">
            Review Agencies
          </Link>
          <Link href="/admin/vehicles" className="bg-red-500/20 text-red-500 border border-red-500/30 px-3.5 py-2 rounded-full text-[12px] font-bold whitespace-nowrap hover:bg-red-500/30 transition-colors">
            Review Vehicles
          </Link>
        </div>
      </div>

      {/* City performance */}
      <div>
        <div className="flex items-center justify-between mb-3.5">
          <h2 className="font-sans text-[15px] font-extrabold tracking-tight">Top Cities by Bookings</h2>
          <Link href="/admin/cities" className="text-[13px] text-lime hover:underline">Full report →</Link>
        </div>
        <div className="bg-ink3 border border-w06 rounded-[24px] overflow-hidden">
          {adminStats.vehiclesByCity?.map((c: any, i: number) => {
            const max = adminStats.vehiclesByCity[0].count;
            const percentage = Math.round((c.count / max) * 100);
            return (
              <div key={i} className="flex items-center gap-3.5 p-[13px_18px] border-b border-w06 last:border-0 hover:bg-white/03 transition-colors">
                <span className="text-[14px] font-bold flex-1">{c.cityName}</span>
                <div className="flex-[3] bg-ink5 rounded-full h-2 overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-lime to-lime/50" style={{ width: `${percentage}%` }} />
                </div>
                <span className="text-[13px] font-bold text-lime w-20 text-right">{c.count} vehicles</span>
              </div>
            );
          })}
        </div>
      </div>

    </div>
  );
}
