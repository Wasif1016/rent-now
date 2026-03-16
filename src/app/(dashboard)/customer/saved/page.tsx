"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
    Heart, Star, MapPin, Gauge,
    Zap, Info, Trash2, Calendar
} from "lucide-react";
import { cn } from "@/lib/utils";

const MOCK_SAVED = [
    {
        id: 1,
        name: "Toyota Corolla GLI",
        image: "https://images.unsplash.com/photo-1623859605075-24da3bbd8034?auto=format&fit=crop&q=80&w=400",
        year: 2023,
        rating: 4.8,
        reviews: 42,
        price: "8,500",
        location: "DHA, Karachi",
        verified: true,
        specs: { transmission: "Auto", fuel: "Petrol" }
    },
    {
        id: 2,
        name: "Honda Civic RS",
        image: "https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&q=80&w=400",
        year: 2024,
        rating: 4.9,
        reviews: 28,
        price: "15,000",
        location: "Gulshan, Karachi",
        verified: true,
        specs: { transmission: "Auto", fuel: "Turbo" }
    },
    {
        id: 3,
        name: "Suzuki Swift",
        image: "https://images.unsplash.com/photo-1590362891991-f776e747a588?auto=format&fit=crop&q=80&w=400",
        year: 2022,
        rating: 4.5,
        reviews: 15,
        price: "6,000",
        location: "Pechs, Karachi",
        verified: false,
        specs: { transmission: "Manual", fuel: "Petrol" }
    }
];

export default function SavedVehiclesPage() {
    const [vehicles, setVehicles] = useState(MOCK_SAVED);

    const unsave = (id: number) => {
        setVehicles(prev => prev.filter(v => v.id !== id));
    };

    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-4 duration-700">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h2 className="text-[28px] font-black tracking-tight mb-2">Saved Vehicles</h2>
                    <p className="text-white/45 text-[14px]">You have {vehicles.length} cars in your wishlist.</p>
                </div>
                {vehicles.length > 0 && (
                    <button
                        onClick={() => setVehicles([])}
                        className="text-[13px] font-bold text-red-400 hover:text-red-300 transition-colors flex items-center gap-2"
                    >
                        <Trash2 size={14} /> Clear all
                    </button>
                )}
            </div>

            {vehicles.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {vehicles.map((v) => (
                        <div
                            key={v.id}
                            className="bg-ink2 border border-white/06 rounded-2xl overflow-hidden group hover:border-lime/30 transition-all duration-500 flex flex-col h-full"
                        >
                            {/* Image Part */}
                            <div className="relative aspect-[16/10] overflow-hidden">
                                <Image
                                    src={v.image}
                                    alt={v.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-3 left-3 flex flex-col gap-2">
                                    {v.verified && (
                                        <div className="px-2.5 py-1 bg-info/10 backdrop-blur-md border border-info/30 rounded-lg text-[10px] font-black uppercase tracking-wider text-info">
                                            Verified
                                        </div>
                                    )}
                                    <div className="px-2.5 py-1 bg-warning/10 backdrop-blur-md border border-warning/30 rounded-lg text-[10px] font-black uppercase tracking-wider text-warning flex items-center gap-1">
                                        <Star size={10} fill="currentColor" /> {v.rating}
                                    </div>
                                </div>
                                <button
                                    onClick={() => unsave(v.id)}
                                    className="absolute top-3 right-3 w-9 h-9 bg-ink/60 backdrop-blur-md border border-white/10 rounded-full flex items-center justify-center text-lime hover:bg-red-400 hover:text-white transition-all shadow-xl"
                                >
                                    <Heart size={16} fill="currentColor" />
                                </button>
                            </div>

                            {/* Info Part */}
                            <div className="p-6 flex flex-col flex-1">
                                <div className="mb-4">
                                    <h3 className="text-[18px] font-black tracking-tight mb-1 group-hover:text-lime transition-colors">
                                        {v.name} <span className="text-white/20 font-bold ml-1">{v.year}</span>
                                    </h3>
                                    <div className="flex items-center gap-2 text-[12px] text-white/45">
                                        <MapPin size={12} className="text-white/20" />
                                        {v.location}
                                    </div>
                                </div>

                                <div className="grid grid-cols-2 gap-3 mb-6">
                                    <div className="p-2.5 rounded-xl bg-ink3/50 border border-white/06 flex items-center gap-2">
                                        <Zap size={14} className="text-lime/60" />
                                        <span className="text-[12px] font-bold text-white/50">{v.specs.transmission}</span>
                                    </div>
                                    <div className="p-2.5 rounded-xl bg-ink3/50 border border-white/06 flex items-center gap-2">
                                        <Gauge size={14} className="text-lime/60" />
                                        <span className="text-[12px] font-bold text-white/50">{v.specs.fuel}</span>
                                    </div>
                                </div>

                                <div className="mt-auto pt-6 border-t border-white/06 flex items-center justify-between gap-4">
                                    <div>
                                        <div className="text-[18px] font-black text-white">PKR {v.price}</div>
                                        <div className="text-[10px] text-white/30 font-bold uppercase tracking-widest">Per Day</div>
                                    </div>
                                    <button className="flex-1 bg-lime text-ink font-black py-3 rounded-xl text-[13px] hover:bg-[#d4ff1a] transition-all flex items-center justify-center gap-2 shadow-[0_8px_16px_rgba(200,255,0,0.1)]">
                                        Book Now <ChevronRight size={14} />
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="py-24 flex flex-col items-center text-center">
                    <div className="w-20 h-20 rounded-full bg-white/03 border border-white/06 flex items-center justify-center text-white/20 mb-6">
                        <Heart size={32} />
                    </div>
                    <h3 className="text-xl font-bold mb-2 text-white/70">No saved vehicles</h3>
                    <p className="text-white/30 text-[14px] max-w-xs mb-10 leading-relaxed">
                        Find cars you love and hit the heart icon to save them here for quick access later.
                    </p>
                    <Link href="/view-all-vehicles" className="px-8 py-3.5 bg-white/06 hover:bg-white/10 border border-white/10 text-white font-bold rounded-xl text-[14px] transition-all">
                        Start Browsing
                    </Link>
                </div>
            )}
        </div>
    );
}

function ChevronRight({ size }: { size: number }) {
    return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m9 18 6-6-6-6" /></svg>;
}
