"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import Link from "next/link";
import Image from "next/image";
import {
  Plus, Car, Pencil, Calendar, Eye,
  Trash2, MapPin, AlertCircle, ToggleLeft,
  ToggleRight, Pause, Play, RefreshCw
} from "lucide-react";
import { cn } from "@/lib/utils";

interface Vehicle {
  id: string;
  title: string;
  slug: string;
  isActive: boolean;
  images: string[] | null;
  priceWithinCity?: number | null;
  priceSelfDrive?: number | null;
  priceOutOfCity?: number | null;
  priceDaily?: number | null;
  city?: { name: string };
  vehicleType?: { name: string } | null;
  category?: { name: string } | null;
  status: "PUBLISHED" | "DRAFT";
  features?: any;
  seats?: number;
  transmission?: string;
  fuelType?: string;
  views?: number;
}

const FILTERS = ["ALL", "ACTIVE", "PENDING", "PAUSED"] as const;
type Filter = typeof FILTERS[number];

export default function VendorVehiclesPage() {
  const { session, loading: authLoading } = useAuth();
  const [vehicles, setVehicles] = useState<Vehicle[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [filter, setFilter] = useState<Filter>("ALL");
  const [togglingId, setTogglingId] = useState<string | null>(null);

  const fetchVehicles = async () => {
    if (!session) return;
    setLoading(true);
    try {
      const headers = { Authorization: `Bearer ${session.access_token}` };
      const res = await fetch("/api/vendor/vehicles", { headers });
      if (res.ok) {
        const data = await res.json();
        setVehicles(data.vehicles || []);
      } else {
        setError("Failed to load your fleet.");
      }
    } catch {
      setError("An error occurred while fetching vehicles.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (!authLoading) fetchVehicles();
  }, [session, authLoading]);

  const toggleActive = async (id: string, current: boolean) => {
    setTogglingId(id);
    try {
      const headers = {
        "Content-Type": "application/json",
        Authorization: `Bearer ${session?.access_token}`,
      };
      const res = await fetch(`/api/vendor/vehicles/${id}`, {
        method: "PATCH",
        headers,
        body: JSON.stringify({ isActive: !current }),
      });
      if (res.ok) {
        setVehicles(vs => vs.map(v => v.id === id ? { ...v, isActive: !current } : v));
      }
    } finally {
      setTogglingId(null);
    }
  };

  // Filter logic for UI (Mocking "PENDING" for units without specific status if needed)
  const filteredVehicles = vehicles.filter(v => {
    if (filter === "ALL") return true;
    if (filter === "ACTIVE") return v.isActive && v.status === "PUBLISHED";
    if (filter === "PAUSED") return !v.isActive;
    if (filter === "PENDING") return v.status === "DRAFT"; // Assuming DRAFT is used for pending review/incomplete
    return true;
  });

  const counts = {
    ALL: vehicles.length,
    ACTIVE: vehicles.filter(v => v.isActive && v.status === "PUBLISHED").length,
    PENDING: vehicles.filter(v => v.status === "DRAFT").length,
    PAUSED: vehicles.filter(v => !v.isActive).length,
  };

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">

      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-[28px] font-black tracking-tight text-white leading-tight">My Vehicles</h1>
          <p className="text-[14px] text-white/45 mt-1 font-medium">
            {counts.ACTIVE} active · {counts.PENDING} pending review · {counts.PAUSED} paused
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/vendor/vehicles/new" className="px-5 py-2.5 rounded-full bg-lime text-ink text-[13px] font-bold hover:bg-[#d4ff1a] hover:shadow-[0_6px_20px_rgba(200,255,0,0.28)] transition-all flex items-center gap-2">
            <Plus className="h-4 w-4" />
            Add Vehicle
          </Link>
          <button onClick={fetchVehicles} className="w-10 h-10 rounded-full bg-white/04 border border-white/08 flex items-center justify-center text-white/40 hover:text-white transition-all">
            <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex gap-[2px] bg-[#1e2012] rounded-[10px] p-[4px] w-fit">
        {FILTERS.map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={cn(
              "px-5 py-2 rounded-[8px] text-[13px] font-semibold transition-all capitalize",
              filter === f ? "bg-[#111209] text-white shadow-lg" : "text-white/45 hover:text-white"
            )}
          >
            {f === "ALL" ? "All" : f}
            <span className="ml-2 opacity-30 text-[11px]">({counts[f]})</span>
          </button>
        ))}
      </div>

      {/* Grid */}
      {loading ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {[...Array(6)].map((_, i) => <div key={i} className="h-80 bg-white/06 rounded-[18px] animate-pulse" />)}
        </div>
      ) : error ? (
        <div className="bg-red-500/05 border border-red-500/10 rounded-[18px] p-8 text-center">
          <AlertCircle className="h-10 w-10 text-red-500 mx-auto mb-4" />
          <p className="text-red-500 font-bold">{error}</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredVehicles.map((v) => {
            const image = v.images?.[0] || null;
            const price = v.priceDaily || v.priceSelfDrive || v.priceWithinCity || 0;

            return (
              <div key={v.id} className="bg-[#17190e] border border-white/06 rounded-[18px] overflow-hidden hover:border-white/10 transition-all group flex flex-col">
                {/* Vehicle Image */}
                <div className="h-[150px] bg-[#1e2012] relative overflow-hidden flex items-center justify-center">
                  {image ? (
                    <Image src={image} alt={v.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" />
                  ) : (
                    <Car className="h-12 w-12 text-white/10" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#17190e] to-transparent opacity-60" />

                  <div className="absolute top-3 left-3">
                    <span className={cn(
                      "text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider flex items-center gap-1.5 backdrop-blur-md border border-white/10",
                      v.isActive ? "bg-green-500/20 text-green-500" : "bg-white/10 text-white/40"
                    )}>
                      <div className={cn("w-1.5 h-1.5 rounded-full", v.isActive ? "bg-green-500" : "bg-white/40")} />
                      {v.isActive ? "Active" : "Paused"}
                    </span>
                  </div>
                </div>

                {/* Vehicle Body */}
                <div className="p-4 pt-3 flex-1 flex flex-col">
                  <div className="text-[10px] font-bold text-lime uppercase tracking-[0.1em] mb-1">
                    {v.category?.name || "Unit"}
                  </div>
                  <h3 className="text-[15px] font-extrabold text-white tracking-tight truncate mb-1">
                    {v.title}
                  </h3>
                  <div className="flex items-center gap-1 text-[12px] text-white/45 mb-4">
                    <MapPin className="h-3 w-3" />
                    {v.city?.name || "Location N/A"}
                  </div>

                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {v.seats && <span className="bg-white/06 text-[11px] text-white/45 px-[9px] py-[3px] rounded-[5px] font-medium">{v.seats} Seats</span>}
                    {v.transmission && <span className="bg-white/06 text-[11px] text-white/45 px-[9px] py-[3px] rounded-[5px] font-medium capitalize">{v.transmission}</span>}
                    {v.fuelType && <span className="bg-white/06 text-[11px] text-white/45 px-[9px] py-[3px] rounded-[5px] font-medium capitalize">{v.fuelType}</span>}
                  </div>

                  <div className="flex items-center justify-between mb-4">
                    <div className="flex items-center gap-1.5 text-[11px] text-white/45">
                      <Eye className="h-3.5 w-3.5" />
                      {v.views || 0} views today
                    </div>
                  </div>

                  <div className="mt-auto pt-4 border-t border-white/06 flex items-center justify-between">
                    <div>
                      <div className="text-[18px] font-black tracking-tight text-white flex items-baseline">
                        <span className="text-[10px] text-lime uppercase mr-1">PKR</span>
                        {price.toLocaleString()}
                      </div>
                      <div className="text-[11px] text-white/20">per day</div>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <Link
                        href={`/vendor/vehicles/${v.id}/edit`}
                        className="w-9 h-9 rounded-[10px] bg-white/04 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all shadow-sm"
                        title="Edit"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                      <Link
                        href={`/vendor/vehicles/calendar?vehicleId=${v.id}`}
                        className="w-9 h-9 rounded-[10px] bg-white/04 border border-white/10 flex items-center justify-center text-white/40 hover:text-white transition-all shadow-sm"
                        title="Availability"
                      >
                        <Calendar className="h-4 w-4" />
                      </Link>
                      <button
                        onClick={() => toggleActive(v.id, v.isActive)}
                        disabled={togglingId === v.id}
                        className={cn(
                          "w-9 h-9 rounded-[10px] border flex items-center justify-center transition-all shadow-sm",
                          v.isActive
                            ? "bg-white/04 border-white/10 text-white/40 hover:text-red-400"
                            : "bg-lime/10 border-lime/20 text-lime"
                        )}
                        title={v.isActive ? "Pause" : "Activate"}
                      >
                        {v.isActive ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}

          {/* Add New CTA Card */}
          <Link href="/vendor/vehicles/new" className="bg-[#17190e] border-2 border-dashed border-white/10 rounded-[18px] flex flex-col items-center justify-center min-h-[280px] group hover:border-lime/40 hover:bg-lime/[0.03] transition-all">
            <div className="w-12 h-12 rounded-full bg-white/04 border border-white/10 flex items-center justify-center text-white/20 group-hover:text-lime group-hover:border-lime/30 transition-all mb-4">
              <Plus className="h-6 w-6" />
            </div>
            <div className="text-[14px] font-bold text-white/45 group-hover:text-white transition-colors">Add Another Vehicle</div>
            <div className="text-[12px] text-white/20 mt-1">No limit on listings</div>
          </Link>
        </div>
      )}
    </div>
  );
}
