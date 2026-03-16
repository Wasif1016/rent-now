import Image from "next/image";
import Link from "next/link";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Users, Gauge, Fuel, MapPin, CheckCircle2 } from "lucide-react";
import { Button } from "../ui/button";
import { getVehicleDisplayTitle } from "@/lib/vehicle-utils";

interface VehicleCardProps {
  vehicle: {
    id: string;
    title: string;
    slug: string;
    year?: number | null;
    mileage?: number | null;
    fuelType?: string | null;
    transmission?: string | null;
    seats?: number | null;
    images: string[] | null;
    priceWithinCity?: number | null;
    priceOutOfCity?: number | null;
    city: {
      name: string;
      slug: string;
    };
    town?: {
      name: string;
      slug: string;
    } | null;
    vendor: {
      name: string;
      verificationStatus?: string | null;
    };
    vehicleModel?: {
      name: string;
      capacity?: number | null;
      vehicleBrand: {
        name: string;
      };
    } | null;
    featured?: boolean;
  };
}

export function VehicleCard({ vehicle }: VehicleCardProps) {
  const displayTitle = getVehicleDisplayTitle(vehicle);
  const imageUrl =
    vehicle.images && Array.isArray(vehicle.images) && vehicle.images.length > 0
      ? vehicle.images[0]
      : "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop";

  const isVerified = vehicle.vendor.verificationStatus === "VERIFIED";
  const locationText = vehicle.town
    ? `${vehicle.town.name}, ${vehicle.city.name}`
    : vehicle.city.name;

  const formatPrice = (price: number) => {
    return new Intl.NumberFormat('en-PK', {
      maximumFractionDigits: 0,
    }).format(price);
  };

  return (
    <Card className="group overflow-hidden hover:shadow-xl hover:border-lime/30 transition-all duration-300 h-full flex flex-col border-w06 bg-ink3">
      <Link href={`/listings/${vehicle.slug}`} className="block">
        <div className="relative aspect-video overflow-hidden bg-ink">
          <Image
            src={imageUrl}
            alt={displayTitle}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          />
          {vehicle.featured && (
            <div className="absolute top-3 left-3 bg-lime text-ink text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider">
              Featured
            </div>
          )}
          {isVerified && (
            <div className="absolute top-3 right-3 bg-ink/80 backdrop-blur-sm text-lime text-[10px] font-bold px-2.5 py-1 rounded-full flex items-center gap-1">
              <CheckCircle2 className="h-3 w-3" />
              Verified
            </div>
          )}
        </div>
      </Link>

      <div className="p-4 flex-1 flex flex-col">
        <div className="flex items-start justify-between mb-3">
          <div className="flex-1 pr-2">
            <Link href={`/listings/${vehicle.slug}`}>
              <h3 className="font-bold text-base text-white mb-1 line-clamp-2 group-hover:text-lime transition-colors">
                {displayTitle}
              </h3>
            </Link>
            {vehicle.vehicleModel && vehicle.title !== displayTitle && (
              <p className="text-xs text-w45 line-clamp-1">
                {vehicle.title}
              </p>
            )}
          </div>
        </div>

        <div className="flex flex-wrap gap-2 mb-3 text-xs text-w45">
          {(vehicle.vehicleModel?.capacity || vehicle.seats) && (
            <span className="flex items-center gap-1 bg-w06 px-2 py-1 rounded-md">
              <Users className="h-3 w-3 text-lime" />
              {vehicle.vehicleModel?.capacity || vehicle.seats} Seats
            </span>
          )}
          {vehicle.year && (
            <span className="flex items-center gap-1 bg-w06 px-2 py-1 rounded-md">
              <Gauge className="h-3 w-3 text-lime" />
              {vehicle.year}
            </span>
          )}
          {vehicle.fuelType && (
            <span className="flex items-center gap-1 bg-w06 px-2 py-1 rounded-md">
              <Fuel className="h-3 w-3 text-lime" />
              {vehicle.fuelType}
            </span>
          )}
        </div>

        <div className="flex items-center gap-1 text-xs text-w45 mb-3">
          <MapPin className="h-3.5 w-3.5" />
          <span>{locationText}</span>
        </div>

        {/* Price Display */}
        {(vehicle.priceWithinCity || vehicle.priceOutOfCity) && (
          <div className="mb-4 p-3 bg-ink rounded-lg border border-w06">
            <div className="flex items-baseline justify-between">
              <div>
                <span className="text-[10px] text-w45 uppercase tracking-wider">Daily Rate</span>
                <div className="text-lg font-black text-lime">
                  PKR {vehicle.priceWithinCity ? formatPrice(vehicle.priceWithinCity) : 'N/A'}
                </div>
              </div>
              {vehicle.priceOutOfCity && (
                <div className="text-right">
                  <span className="text-[10px] text-w45 uppercase tracking-wider">Out of City</span>
                  <div className="text-sm font-bold text-white">
                    PKR {formatPrice(vehicle.priceOutOfCity)}
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="mt-auto">
          <Button variant="default" className="w-full" asChild>
            <Link href={`/listings/${vehicle.slug}`}>View Details</Link>
          </Button>
        </div>
      </div>
    </Card>
  );
}
