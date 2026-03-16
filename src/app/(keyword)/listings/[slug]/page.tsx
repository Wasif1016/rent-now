import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Image from "next/image";
import { getVehicleBySlug, searchVehicles } from "@/lib/data";
import { getVehicleDisplayTitle } from "@/lib/vehicle-utils";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Users,
  Gauge,
  Fuel,
  MapPin,
  Calendar,
  Phone,
  MessageCircle,
} from "lucide-react";
import { Breadcrumbs } from "@/components/seo/breadcrumbs";
import Link from "next/link";
import { VehicleCard } from "@/components/search/vehicle-card-redesigned";
import { ListingSchema } from "@/components/seo/listing-schema";
import { BookingCTA } from "@/components/booking/booking-cta";

interface PageProps {
  params: Promise<{ slug: string }>;
}

function formatPrice(amount: number): string {
  return `Rs. ${amount.toLocaleString()}`;
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const vehicle = await getVehicleBySlug(slug);

  if (!vehicle) {
    return {
      title: "Vehicle Not Found",
    };
  }

  const displayTitle = getVehicleDisplayTitle(vehicle);
  const images = Array.isArray(vehicle.images)
    ? (vehicle.images as string[])
    : [];
  const mainImage =
    images[0] ||
    "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop";

  const description = vehicle.description
    ? vehicle.description.slice(0, 160)
    : `Rent ${displayTitle} in ${vehicle.city.name}. Reliable car rental service with RentNowPK.`;

  return {
    title: `${displayTitle} for Rent | ${vehicle.city.name}`,
    description,
    openGraph: {
      title: `${displayTitle} for Rent | ${vehicle.city.name}`,
      description,
      images: [mainImage],
    },
    twitter: {
      card: "summary_large_image",
      title: `${displayTitle} for Rent | ${vehicle.city.name}`,
      description,
      images: [mainImage],
    },
  };
}

// Function to get related listings
async function RelatedListings({
  citySlug,
  currentSlug,
}: {
  citySlug: string;
  currentSlug: string;
}) {
  const { vehicles } = await searchVehicles({ citySlug, limit: 5 });
  const related = vehicles.filter((v) => v.slug !== currentSlug).slice(0, 4);

  if (related.length === 0) return null;

  return (
    <section className="bg-background py-12 md:py-16 border-t">
      <div className="container mx-auto px-4 sm:px-6">
        <h2 className="text-2xl font-bold mb-6">
          More Cars in {related[0].city.name}
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((v) => (
            <VehicleCard
              key={v.id}
              vehicle={{
                ...v,
                images: Array.isArray(v.images) ? (v.images as string[]) : [],
              }}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default async function ListingDetailPage({ params }: PageProps) {
  const { slug } = await params;
  const vehicle = await getVehicleBySlug(slug);

  if (!vehicle) {
    notFound();
  }

  const displayTitle = getVehicleDisplayTitle(vehicle);
  const images = Array.isArray(vehicle.images)
    ? (vehicle.images as string[])
    : [];
  const mainImage =
    images[0] ||
    "https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=800&h=600&fit=crop";
  const otherImages = images.slice(1);

  const location = vehicle.town
    ? `${vehicle.town.name}, ${vehicle.city.name}`
    : vehicle.city.name;

  const capacity = vehicle.seatingCapacity ?? vehicle.seats;

  // Hardcoded WhatsApp number as per request
  const whatsappNumber = "923144174625";
  const telHref = `tel:+${whatsappNumber}`;

  const vehicleName = displayTitle;

  // Construct the message with line breaks and details
  const priceDisplay = vehicle.priceWithDriver
    ? `${formatPrice(vehicle.priceWithDriver)} (With Driver)`
    : vehicle.priceSelfDrive
      ? `${formatPrice(vehicle.priceSelfDrive)} (Self Drive)`
      : "Price on request";

  const listingLink = `https://rentnowpk.com/listings/${vehicle.slug}`;

  const message = `I would like to rent a car of following details:

${vehicleName}
${priceDisplay}
${listingLink}

Is that available ?`;

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    message
  )}`;

  const breadcrumbs = [
    { name: "Home", url: "/" },
    { name: vehicle.city.name, url: `/rent-a-car/${vehicle.city.slug}` },
    { name: displayTitle, url: `/listings/${vehicle.slug}` },
  ];

  const hasAnyPrice =
    vehicle.priceWithDriver != null ||
    vehicle.priceSelfDrive != null ||
    vehicle.priceDaily != null ||
    vehicle.priceHourly != null ||
    vehicle.priceMonthly != null ||
    vehicle.priceWithinCity != null ||
    vehicle.priceOutOfCity != null;

  return (
    <>
      <ListingSchema vehicle={vehicle} />
      <div className="listing-detail pb-24 lg:pb-32">

        {/* ── Breadcrumbs & Title ──────────────────────────────── */}
        <div className="bg-ink2 border-b border-w06 pt-28 pb-12">
          <div className="container max-w-[1200px] mx-auto px-6 md:px-12">
            <Breadcrumbs items={breadcrumbs} />
            <div className="mt-8">
              <p className="eyebrow text-lime text-[11px] font-bold tracking-[0.14em] uppercase mb-3">Vehicle Details</p>
              <h1 className="text-white text-[clamp(28px,3.5vw,44px)] font-black tracking-[-0.04em] leading-[1.1]">
                {displayTitle}
              </h1>
              <div className="flex items-center gap-3 text-w45 text-[14px] mt-4">
                <MapPin className="h-4 w-4 text-lime" />
                {location}
              </div>
            </div>
          </div>
        </div>

        {/* ── Main Layout ────────────────────────────────────────── */}
        <div className="container max-w-[1200px] mx-auto px-6 md:px-12 mt-12">
          <div className="flex flex-col lg:flex-row gap-12">

            {/* Gallery & Content */}
            <div className="lg:w-2/3 space-y-12">

              {/* Gallery Grid */}
              <div className="gallery-grid grid grid-cols-1 md:grid-cols-4 gap-3">
                <div className="md:col-span-4 aspect-video relative rounded-[32px] overflow-hidden border border-w06">
                  <Image
                    src={mainImage}
                    alt={displayTitle}
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                {otherImages.slice(0, 4).map((img, idx) => (
                  <div key={idx} className="aspect-video relative rounded-2xl overflow-hidden border border-w06">
                    <Image src={img} alt={`${displayTitle} ${idx + 2}`} fill className="object-cover" />
                  </div>
                ))}
              </div>

              {/* Specs Grid */}
              <div className="spec-grid grid grid-cols-2 md:grid-cols-4 gap-3">
                <div className="spec-card bg-w03 p-6 rounded-[24px] border border-w03">
                  <p className="text-w20 text-[11px] font-bold tracking-[0.05em] uppercase mb-1">Seats</p>
                  <p className="text-white text-[15px] font-extrabold">{capacity || 5} Passengers</p>
                </div>
                <div className="spec-card bg-w03 p-6 rounded-[24px] border border-w03">
                  <p className="text-w20 text-[11px] font-bold tracking-[0.05em] uppercase mb-1">Year</p>
                  <p className="text-white text-[15px] font-extrabold">{vehicle.year || "2023"}</p>
                </div>
                <div className="spec-card bg-w03 p-6 rounded-[24px] border border-w03">
                  <p className="text-w20 text-[11px] font-bold tracking-[0.05em] uppercase mb-1">Fuel</p>
                  <p className="text-white text-[15px] font-extrabold">{vehicle.fuelType || "Petrol"}</p>
                </div>
                <div className="spec-card bg-w03 p-6 rounded-[24px] border border-w03">
                  <p className="text-w20 text-[11px] font-bold tracking-[0.05em] uppercase mb-1">Transmission</p>
                  <p className="text-white text-[15px] font-extrabold text-lime">{vehicle.transmission || "Automatic"}</p>
                </div>
              </div>

              {/* Description */}
              {vehicle.description && (
                <div className="description">
                  <h2 className="text-white text-[24px] font-black tracking-[-0.03em] mb-6">Description</h2>
                  <div className="text-w45 text-[16px] leading-[1.8] whitespace-pre-line max-w-[800px]">
                    {vehicle.description}
                  </div>
                </div>
              )}

              {/* Features Tags */}
              {vehicle.features && Array.isArray(vehicle.features) && (
                <div className="features">
                  <h2 className="text-white text-[24px] font-black tracking-[-0.03em] mb-6">Top Features</h2>
                  <div className="flex flex-wrap gap-2.5">
                    {(vehicle.features as string[])
                      .flatMap((f) => f.split(/[,|]/))
                      .map((f) => f.trim())
                      .filter((f) => f)
                      .map((feature, idx) => (
                        <span key={idx} className="bg-w03 text-white text-[13px] font-semibold px-4 py-2 rounded-full border border-w06">
                          {feature}
                        </span>
                      ))}
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar Sticky CTA */}
            <div className="lg:w-1/3">
              <div className="sticky top-32 bg-ink border border-w06 p-8 rounded-[32px] overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-lime/10 blur-[80px] pointer-events-none" />

                <h3 className="text-white text-[20px] font-black tracking-[-0.03em] mb-10">Instant Booking</h3>

                <div className="prices space-y-4 mb-10">
                  {vehicle.priceWithinCity != null && (
                    <div className="p-4 bg-white/03 border border-white/06 rounded-2xl flex items-center justify-between group-hover:border-white/10 transition-all">
                      <div>
                        <div className="text-white/30 text-[10px] font-black uppercase tracking-widest mb-1">Within City</div>
                        <div className="text-white text-[18px] font-black">{formatPrice(vehicle.priceWithinCity)}</div>
                      </div>
                      <div className="text-white/20 text-[11px] font-bold">/day</div>
                    </div>
                  )}
                  {vehicle.priceSelfDrive != null && (
                    <div className="p-4 bg-white/03 border border-white/06 rounded-2xl flex items-center justify-between group-hover:border-white/10 transition-all">
                      <div>
                        <div className="text-white/30 text-[10px] font-black uppercase tracking-widest mb-1">Self Drive</div>
                        <div className="text-white text-[18px] font-black">{formatPrice(vehicle.priceSelfDrive)}</div>
                      </div>
                      <div className="text-white/20 text-[11px] font-bold">/day</div>
                    </div>
                  )}
                  {vehicle.priceOutOfCity != null && (
                    <div className="p-4 bg-white/03 border border-white/06 rounded-2xl flex items-center justify-between group-hover:border-white/10 transition-all">
                      <div>
                        <div className="text-white/30 text-[10px] font-black uppercase tracking-widest mb-1">Out of City</div>
                        <div className="text-white text-[18px] font-black">{formatPrice(vehicle.priceOutOfCity)}</div>
                      </div>
                      <div className="text-white/20 text-[11px] font-bold">/day</div>
                    </div>
                  )}
                </div>

                <BookingCTA
                  vehicle={{
                    id: vehicle.id,
                    vendorId: (vehicle as any).vendorId,
                    title: displayTitle,
                    slug: vehicle.slug,
                    cityName: vehicle.city.name,
                    driverOption: (vehicle.driverOption as any) || "BOTH",
                    priceWithinCity: vehicle.priceWithinCity,
                    priceOutOfCity: vehicle.priceOutOfCity,
                    priceSelfDrive: vehicle.priceSelfDrive,
                    vendorWhatsapp: whatsappNumber,
                    vendorPhone: whatsappNumber
                  }}
                  whatsappUrl={whatsappUrl}
                  telHref={telHref}
                />

                <div className="mt-8 flex items-center justify-center gap-2 text-w20 text-[11px] font-black uppercase tracking-[0.1em]">
                  <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse shadow-[0_0_8px_rgba(200,255,0,0.5)]" />
                  Agency Active Now
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Related Listings Section */}
        <div className="mt-32">
          <RelatedListings
            citySlug={vehicle.city.slug}
            currentSlug={vehicle.slug}
          />
        </div>
      </div>
    </>
  );
}
