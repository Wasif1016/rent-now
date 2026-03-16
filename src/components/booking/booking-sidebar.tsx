"use client";

import { useState } from "react";
import Link from "next/link";
import { MessageCircle, Phone, CalendarCheck } from "lucide-react";
import { BookingModal, type BookingVehicleProps } from "@/components/booking/booking-modal";

// Props are passed down from the server component (listings/[slug]/page.tsx)
interface BookingSidebarProps {
  vehicle: BookingVehicleProps;
  whatsappUrl: string;
  telHref:     string;
}

export function BookingSidebar({ vehicle, whatsappUrl, telHref }: BookingSidebarProps) {
  const [modalOpen, setModalOpen] = useState(false);

  const hasAnyPrice =
    vehicle.priceWithinCity != null ||
    vehicle.priceOutOfCity  != null ||
    vehicle.priceSelfDrive  != null;

  return (
    <>
      {/* Sticky sidebar card */}
      <div className="bg-ink3 border border-white/08 rounded-2xl p-5 sticky top-[80px]
                      shadow-[0_4px_40px_rgba(0,0,0,0.4)]">
        <h2 className="text-[13px] font-bold text-white/40 uppercase tracking-[0.12em] mb-4">
          Booking Options
        </h2>

        {/* Prices */}
        {hasAnyPrice && (
          <div className="flex flex-col gap-2.5 mb-5 pb-5 border-b border-white/06">
            {vehicle.priceWithinCity != null && (
              <div className="flex justify-between items-baseline gap-2">
                <span className="text-[12px] text-white/50">Within City (With Driver)</span>
                <span className="text-[14px] font-black text-white">
                  PKR {vehicle.priceWithinCity.toLocaleString()}
                  <span className="text-[11px] font-normal text-white/35">/day</span>
                </span>
              </div>
            )}
            {vehicle.priceSelfDrive != null && (
              <div className="flex justify-between items-baseline gap-2">
                <span className="text-[12px] text-white/50">Self Drive</span>
                <span className="text-[14px] font-black text-white">
                  PKR {vehicle.priceSelfDrive.toLocaleString()}
                  <span className="text-[11px] font-normal text-white/35">/day</span>
                </span>
              </div>
            )}
            {vehicle.priceOutOfCity != null && (
              <div className="flex justify-between items-baseline gap-2">
                <span className="text-[12px] text-white/50">Out of City (With Driver)</span>
                <span className="text-[14px] font-black text-white">
                  PKR {vehicle.priceOutOfCity.toLocaleString()}
                  <span className="text-[11px] font-normal text-white/35">/day</span>
                </span>
              </div>
            )}
          </div>
        )}

        {/* CTAs */}
        <div className="flex flex-col gap-2">
          {/* Primary: Book Now → opens modal */}
          <button
            onClick={() => setModalOpen(true)}
            className="w-full flex items-center justify-center gap-2
                       bg-lime text-ink font-black text-[14px]
                       py-3.5 rounded-xl hover:bg-lime/90
                       active:scale-[0.98] transition-all
                       shadow-[0_0_24px_rgba(200,255,0,0.2)]
                       hover:shadow-[0_0_36px_rgba(200,255,0,0.3)]"
          >
            <CalendarCheck className="h-4.5 w-4.5 h-5 w-5" />
            Book Now
          </button>

          {/* Secondary: WhatsApp */}
          <Link
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full flex items-center justify-center gap-2
                       bg-[#25D366]/10 border border-[#25D366]/20
                       text-[#25D366] font-bold text-[13px]
                       py-3 rounded-xl hover:bg-[#25D366]/15
                       transition-colors"
          >
            <MessageCircle className="h-4 w-4" />
            WhatsApp Now
          </Link>

          {/* Tertiary: Call */}
          <Link
            href={telHref}
            className="w-full flex items-center justify-center gap-2
                       bg-white/06 border border-white/08
                       text-white/60 hover:text-white font-semibold text-[13px]
                       py-3 rounded-xl transition-colors"
          >
            <Phone className="h-4 w-4" />
            Call for Quick Booking
          </Link>
        </div>

        {/* Trust note */}
        <p className="text-[11px] text-white/25 text-center mt-4 leading-relaxed">
          Small advance confirms booking · Balance paid to driver
        </p>
      </div>

      {/* Modal */}
      <BookingModal
        vehicle={vehicle}
        open={modalOpen}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
