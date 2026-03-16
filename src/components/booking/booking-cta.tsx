"use client";

import { useState } from "react";
import { MessageCircle, Phone, CalendarCheck2 } from "lucide-react";
import { BookingModal, BookingVehicleProps } from "./booking-modal";

interface BookingCTAProps {
    vehicle: BookingVehicleProps;
    whatsappUrl: string;
    telHref: string;
}

export function BookingCTA({ vehicle, whatsappUrl, telHref }: BookingCTAProps) {
    const [isModalOpen, setIsModalOpen] = useState(false);

    return (
        <>
            <div className="actions flex flex-col gap-3">
                <button
                    onClick={() => setIsModalOpen(true)}
                    className="flex items-center justify-center gap-3 w-full h-[60px] bg-lime text-ink rounded-2xl text-[16px] font-black hover:bg-[#d4ff1a] hover:shadow-[0_10px_30px_rgba(200,255,0,0.2)] transition-all active:scale-[0.98]"
                >
                    <CalendarCheck2 className="h-5 w-5" />
                    Request Booking
                </button>

                <div className="grid grid-cols-2 gap-3">
                    <a
                        href={whatsappUrl}
                        target="_blank"
                        className="flex items-center justify-center gap-2.5 h-[54px] bg-white/03 text-white border border-white/06 rounded-2xl text-[14px] font-bold hover:bg-white/06 transition-all"
                    >
                        <MessageCircle className="h-4.5 w-4.5 text-[#25D366]" />
                        WhatsApp
                    </a>
                    <a
                        href={telHref}
                        className="flex items-center justify-center gap-2.5 h-[54px] bg-white/03 text-white border border-white/06 rounded-2xl text-[14px] font-bold hover:bg-white/06 transition-all"
                    >
                        <Phone className="h-4.5 w-4.5 text-info" />
                        Call Now
                    </a>
                </div>
            </div>

            <BookingModal
                vehicle={vehicle}
                open={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
}
