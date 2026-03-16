"use client";

import Image from "next/image";
import Link from "next/link";
import { MapPin, Users, CheckCircle2, Car, ArrowRight } from "lucide-react";
import { getVehicleDisplayTitle } from "@/lib/vehicle-utils";

interface VehicleCardProps {
  vehicle: {
    id: string;
    title: string;
    slug: string;
    seats?: number | null;
    seatingCapacity?: number | null;
    images: string[] | null;
    city: { name: string; slug: string };
    town?: { name: string; slug: string } | null;
    vehicleType?: { id: string; name: string; slug: string } | null;
    vehicleModel?: {
      name: string;
      vehicleBrand: { name: string };
    } | null;
    vendor: {
      name: string;
      verificationStatus?: string | null;
      phone?: string | null;
      whatsappPhone?: string | null;
    };
    priceWithinCity?: number | null;
    priceOutOfCity?: number | null;
    priceSelfDrive?: number | null;
    driverOption?: string | null;
    featured?: boolean;
  };
}

function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString()}`;
}

function buildWAUrl(vehicle: VehicleCardProps["vehicle"]): string {
  const phone = "923144174625";
  const name = getVehicleDisplayTitle(vehicle);
  const loc = vehicle.town
    ? `${vehicle.town.name}, ${vehicle.city.name}`
    : vehicle.city.name;
  const msg = encodeURIComponent(
    `Hi, I'm interested in booking ${name} in ${loc}. Please confirm availability.`
  );
  return `https://wa.me/${phone}?text=${msg}`;
}

async function trackClick(vehicleId: string, type: "whatsapp" | "call") {
  try {
    await fetch(`/api/vehicles/${vehicleId}/track`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ type }),
    });
  } catch {
    // silent
  }
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  const displayTitle = getVehicleDisplayTitle(vehicle);
  const imageUrl =
    vehicle.images && vehicle.images.length > 0
      ? vehicle.images[0]
      : "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop";

  const isVerified = vehicle.vendor.verificationStatus === "VERIFIED";
  const seating = vehicle.seatingCapacity ?? vehicle.seats;
  const locationText = vehicle.town
    ? `${vehicle.town.name}, ${vehicle.city.name}`
    : vehicle.city.name;

  const leadPrice = vehicle.priceWithinCity ?? vehicle.priceOutOfCity ?? vehicle.priceSelfDrive;
  const waUrl = buildWAUrl(vehicle);

  return (
    <article className="vehicle-card group bg-ink border border-w03 rounded-[28px] overflow-hidden hover:border-w10 hover:bg-ink2 transition-all duration-300">
      <Link href={`/listings/${vehicle.slug}`} className="block relative aspect-[14/10] overflow-hidden">
        <Image
          src={imageUrl}
          alt={displayTitle}
          fill
          className="object-cover transition-transform duration-700 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 33vw"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/60 to-transparent" />

        {vehicle.featured && (
          <div className="absolute top-4 left-4 bg-lime text-ink text-[10px] font-black px-3 py-1 rounded-full uppercase tracking-wider shadow-lg">
            Featured
          </div>
        )}

        {isVerified && (
          <div className="absolute top-4 right-4 flex items-center gap-1.5 bg-ink/60 backdrop-blur-md text-white text-[10px] font-bold px-3 py-1.5 rounded-full border border-w10">
            <CheckCircle2 className="h-3 w-3 text-lime" />
            Verified
          </div>
        )}
      </Link>

      <div className="p-6">
        <div className="mb-4">
          <Link href={`/listings/${vehicle.slug}`}>
            <h3 className="text-white text-[17px] font-extrabold tracking-[-0.02em] leading-tight mb-2 group-hover:text-lime transition-colors">
              {displayTitle}
            </h3>
          </Link>
          <div className="flex items-center gap-2 text-w45 text-[12px] font-medium">
            <MapPin className="h-3.5 w-3.5 text-lime/50" />
            {locationText}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3 mb-6">
          <div className="flex items-center gap-2.5 bg-w03 rounded-xl px-3 py-2 border border-w03">
            <Users className="h-4 w-4 text-lime" />
            <span className="text-w70 text-[13px] font-semibold">{seating || 5} Seats</span>
          </div>
          <div className="flex items-center gap-2.5 bg-w03 rounded-xl px-3 py-2 border border-w03">
            <Car className="h-4 w-4 text-lime" />
            <span className="text-w70 text-[13px] font-semibold">Automatic</span>
          </div>
        </div>

        <div className="flex items-center justify-between pt-6 border-t border-w06">
          <div className="price-stack">
            <div className="text-w20 text-[11px] font-bold tracking-[0.05em] uppercase mb-0.5">Starting From</div>
            <div className="text-white text-[19px] font-black tracking-[-0.03em]">
              {leadPrice ? formatPKR(leadPrice) : "Ask"}
              <span className="text-w20 text-[12px] font-bold ml-1">/day</span>
            </div>
          </div>
          <Link
            href={waUrl}
            target="_blank"
            className="w-11 h-11 bg-lime text-ink rounded-full flex items-center justify-center hover:bg-[#d4ff1a] hover:shadow-[0_0_20px_var(--color-lime-glow)] transition-all"
            onClick={() => trackClick(vehicle.id, "whatsapp")}
          >
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </article>
  );
}
