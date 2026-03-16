"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import {
  CalendarCheck, Clock, CheckCircle2, XCircle,
  RefreshCw, Phone, MessageSquare, MoreVertical,
  Download, Filter
} from "lucide-react";
import { cn } from "@/lib/utils";

// ── Types ─────────────────────────────────────────────────────
interface Booking {
  id: string;
  refNumber: string | null;
  status: "PENDING" | "CONFIRMED" | "CANCELLED" | "COMPLETED";
  userName: string;
  userPhone: string;
  rentalType: string | null;
  driverOption: string | null;
  baseAmount: number | null;
  platformFee: number | null;
  totalAmount: number | null;
  advanceAmount: number | null;
  bookingDate: string | null;
  startDateTime: string | null;
  endDateTime: string | null;
  expiresAt: string | null;
  createdAt: string;
  vehicle: {
    title: string;
    slug: string;
    images: string[] | null;
  };
}

// ── Helpers ───────────────────────────────────────────────────
const STATUS_META: Record<string, { label: string; class: string; dot: string }> = {
  PENDING: { label: "Pending", class: "bg-amber-500/10 text-amber-500", dot: "bg-amber-500" },
  CONFIRMED: { label: "Confirmed", class: "bg-green-500/10 text-green-500", dot: "bg-green-500" },
  CANCELLED: { label: "Cancelled", class: "bg-red-500/10 text-red-500", dot: "bg-red-500" },
  COMPLETED: { label: "Completed", class: "bg-white/06 text-white/45", dot: "bg-white/45" },
};

function fmt(n: number | null | undefined, fallback = "—") {
  if (n == null) return fallback;
  return `PKR ${n.toLocaleString()}`;
}

function fmtDateRange(start: string | null, end: string | null, single: string | null) {
  if (!start && !single) return "—";
  const s = new Date(start || single!);
  const e = end ? new Date(end) : null;

  const options: Intl.DateTimeFormatOptions = { day: "numeric", month: "short" };
  if (!e || s.toDateString() === e.toDateString()) {
    return s.toLocaleDateString("en-PK", options);
  }
  return `${s.toLocaleDateString("en-PK", options)} – ${e.toLocaleDateString("en-PK", options)}`;
}

function getDuration(start: string | null, end: string | null) {
  if (!start || !end) return "1 day";
  const diff = new Date(end).getTime() - new Date(start).getTime();
  const days = Math.ceil(diff / (1000 * 60 * 60 * 24)) || 1;
  return `${days} ${days === 1 ? "day" : "days"}`;
}

// ── Booking card ──────────────────────────────────────────────
function BookingCard({
  booking, onStatus,
}: {
  booking: Booking;
  onStatus: (id: string, status: string) => void;
}) {
  const meta = STATUS_META[booking.status] ?? STATUS_META.PENDING;
  const isNew = booking.status === "PENDING";

  return (
    <div className={cn(
      "bg-[#17190e] border border-white/06 rounded-[18px] p-5 transition-all hover:border-white/10 relative overflow-hidden",
      isNew && "border-lime/20 bg-lime/[0.03] ring-1 ring-lime/10"
    )}>
      <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 mb-4">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-white/04 border border-white/08 overflow-hidden flex items-center justify-center shrink-0">
            <CalendarCheck className="h-6 w-6 text-white/20" />
          </div>
          <div>
            <div className="flex items-center gap-2 mb-1">
              <span className="text-[15px] font-black text-white tracking-tight leading-none">
                {booking.vehicle.title}
              </span>
              <span className={cn(
                "text-[10px] font-bold px-[10px] py-[3px] rounded-full uppercase tracking-[0.06em] flex items-center gap-[5px]",
                "before:content-[''] before:w-[5px] before:h-[5px] before:rounded-full",
                meta.class,
                `before:${meta.dot}`
              )}>
                {meta.label}
              </span>
            </div>
            <p className="text-[11px] text-white/20">
              #{booking.refNumber || booking.id.slice(0, 8).toUpperCase()} · Received {new Date(booking.createdAt).toLocaleDateString()}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button className="w-8 h-8 rounded-lg bg-white/04 border border-white/08 flex items-center justify-center text-white/40 hover:text-white transition-all">
            <MoreVertical className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Customer Info */}
      <div className="flex items-center gap-3 mb-4">
        <div className="w-9 h-9 rounded-full bg-[#1e2012] border border-white/10 flex items-center justify-center text-base">👤</div>
        <div>
          <div className="text-[14px] font-bold text-white">{booking.userName}</div>
          <div className="text-[12px] text-white/45">{booking.userPhone}</div>
        </div>
      </div>

      {/* Booking Specs Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 p-4 bg-[#1e2012] rounded-[10px] mb-4">
        <div>
          <div className="text-[10px] text-white/20 uppercase tracking-wider mb-1">Dates</div>
          <div className="text-[13px] font-semibold text-white">
            {fmtDateRange(booking.startDateTime, booking.endDateTime, booking.bookingDate)}
          </div>
        </div>
        <div>
          <div className="text-[10px] text-white/20 uppercase tracking-wider mb-1">Type</div>
          <div className="text-[13px] font-semibold text-white uppercase">
            {booking.rentalType?.replace(/_/g, " ") || "Daily"} · {getDuration(booking.startDateTime, booking.endDateTime)}
          </div>
        </div>
        <div>
          <div className="text-[10px] text-white/20 uppercase tracking-wider mb-1">Driver</div>
          <div className="text-[13px] font-semibold text-white uppercase">
            {booking.driverOption?.replace(/_/g, " ") || "Self Drive"}
          </div>
        </div>
        <div>
          <div className="text-[10px] text-white/20 uppercase tracking-wider mb-1">Total</div>
          <div className="text-[13px] font-bold text-lime">
            {fmt(booking.totalAmount)}
          </div>
        </div>
      </div>

      {/* Actions */}
      <div className="flex flex-wrap gap-2">
        {booking.status === "PENDING" && (
          <>
            <button
              onClick={() => onStatus(booking.id, "CONFIRMED")}
              className="px-5 py-2.5 rounded-full bg-lime text-ink text-[12px] font-black hover:bg-[#d4ff1a] transition-all"
            >
              ✓ Accept & Confirm
            </button>
            <button
              onClick={() => onStatus(booking.id, "CANCELLED")}
              className="px-5 py-2.5 rounded-full bg-red-500/10 text-red-500 border border-red-500/20 text-[12px] font-bold hover:bg-red-500/20 transition-all"
            >
              ✗ Decline
            </button>
          </>
        )}

        {booking.status === "CONFIRMED" && (
          <button
            onClick={() => onStatus(booking.id, "COMPLETED")}
            className="px-5 py-2.5 rounded-full bg-white/06 border border-white/10 text-[12px] font-bold text-white/70 hover:border-white/20 transition-all"
          >
            ✓ Mark as Completed
          </button>
        )}

        <button
          onClick={() => window.open(`https://wa.me/${booking.userPhone.replace(/\D/g, "")}`, "_blank")}
          className="px-5 py-2.5 rounded-full border border-white/10 text-[12px] font-bold text-white/70 hover:border-white/20 transition-all flex items-center gap-2"
        >
          <MessageSquare className="h-3.5 w-3.5" />
          WhatsApp
        </button>

        <button className="px-5 py-2.5 rounded-full border border-white/10 text-[12px] font-bold text-white/70 hover:border-white/20 transition-all flex items-center gap-2">
          <Phone className="h-3.5 w-3.5" />
          Call
        </button>
      </div>
    </div>
  );
}

// ── Page ──────────────────────────────────────────────────────
const FILTERS = ["ALL", "PENDING", "CONFIRMED", "COMPLETED", "CANCELLED"] as const;
type Filter = typeof FILTERS[number];

export default function VendorBookingsPage() {
  const { session, loading: authLoading } = useAuth();
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("ALL");

  const fetchBookings = async () => {
    if (!session) return;
    setLoading(true);
    try {
      const headers = { Authorization: `Bearer ${session.access_token}` };
      const url = filter === "ALL" ? "/api/vendor/bookings" : `/api/vendor/bookings?status=${filter}`;
      const res = await fetch(url, { headers });
      if (res.ok) {
        const data = await res.json();
        setBookings(data.bookings || []);
      } else {
        setError("Failed to load reservations.");
      }
    } catch {
      setError("An error occurred while fetching bookings.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading) fetchBookings();
  }, [session, authLoading, filter]);

  const handleStatus = async (id: string, status: string) => {
    if (!session) return;
    try {
      const res = await fetch(`/api/vendor/bookings/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.access_token}`,
        },
        body: JSON.stringify({ status }),
      });

      if (res.ok) {
        setBookings(prev => prev.map(b => b.id === id ? { ...b, status: status as any } : b));
      }
    } catch (err) {
      console.error("Failed to update status", err);
    }
  };

  const filtered = bookings; // Filtering is done on server-side via `filter` state
  const counts = bookings.reduce<Record<string, number>>((acc, b) => {
    acc[b.status] = (acc[b.status] ?? 0) + 1;
    return acc;
  }, {});

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">

      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-black tracking-tight text-white leading-tight">Bookings</h1>
          <p className="text-[14px] text-white/45 mt-1 font-medium">
            Manage all incoming and past reserveration requests.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <button className="px-5 py-2.5 rounded-full border-[1.5px] border-white/10 text-[13px] font-bold text-white/70 hover:border-white/20 transition-all flex items-center gap-2">
            <Download className="h-4 w-4" />
            Export CSV
          </button>
          <button onClick={fetchBookings} className="w-10 h-10 rounded-full bg-white/04 border border-white/08 flex items-center justify-center text-white/40 hover:text-white transition-all">
            <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="tabs flex gap-[2px] bg-[#1e2012] rounded-[10px] p-[4px] w-fit">
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-5 py-2 rounded-[8px] text-[13px] font-semibold transition-all",
              filter === f ? "bg-[#111209] text-white shadow-lg" : "text-white/45 hover:text-white"
            )}
          >
            {f === "ALL" ? "All" : f}
            {counts[f] && <span className="ml-2 opacity-30">({counts[f]})</span>}
          </button>
        ))}
      </div>

      {/* Bookings List */}
      {loading ? (
        <div className="space-y-4">
          {[...Array(3)].map((_, i) => <div key={i} className="h-64 bg-white/06 rounded-[18px] animate-pulse" />)}
        </div>
      ) : filtered.length === 0 ? (
        <div className="bg-[#17190e] border border-white/06 rounded-[18px] p-20 text-center">
          <CalendarCheck className="h-12 w-12 text-white/10 mx-auto mb-4" />
          <h3 className="text-white text-base font-bold">No bookings found</h3>
          <p className="text-white/40 text-sm mt-1">Try changing the filter or wait for new requests.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filtered.map(b => (
            <BookingCard key={b.id} booking={b} onStatus={handleStatus} />
          ))}
        </div>
      )}
    </div>
  );
}
