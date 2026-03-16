"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { HeroFiltersSection, HeroResults } from "./hero-filters-section";
import type { Vehicle, LocationOption } from "@/types";
import { ArrowRight, MapPin } from "lucide-react";

interface HeroSectionClientProps {
  vehicles: Vehicle[];
  cities: LocationOption[];
  vehicleTypes: Array<{ id: string; name: string; slug: string }>;
}

const QUICK_CITIES = [
  { name: "Karachi", slug: "karachi" },
  { name: "Lahore", slug: "lahore" },
  { name: "Islamabad", slug: "islamabad" },
  { name: "Rawalpindi", slug: "rawalpindi" },
  { name: "Peshawar", slug: "peshawar" },
];

export function HeroSectionClient({
  vehicles,
  cities,
  vehicleTypes,
}: HeroSectionClientProps) {
  const [filteredVehicles, setFilteredVehicles] = useState<Vehicle[]>(vehicles);

  return (
    <div className="flex flex-col min-h-screen w-full relative">

      {/* ── Hero section ────────────────────────────────────────────── */}
      <section className="hero relative min-h-screen pt-[64px] flex flex-col justify-center overflow-hidden">
        {/* Hero Noise & Glow */}
        <div className="absolute inset-0 pointer-events-none opacity-[0.025] bg-repeat" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`, backgroundSize: '200px' }} />
        <div className="absolute top-[-200px] left-1/2 -translate-x-1/2 w-[800px] h-[800px] rounded-full bg-radial-gradient from-lime/7 to-transparent pointer-events-none" />

        <div className="hero-inner relative z-[2] px-6 md:px-12 max-w-[1200px] mx-auto w-full py-20 lg:py-28">
          {/* Eyebrow / Tag */}
          <div className="hero-tag inline-flex items-center gap-2 bg-lime-dim border border-lime/25 text-lime text-[11px] font-bold tracking-[0.1em] uppercase px-3.5 py-1.5 rounded-full mb-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
            Pakistan&apos;s #1 Car Rental Platform
          </div>

          <h1 className="text-white text-[max(60px,min(7.5vw,110px))] font-black tracking-[-0.05em] leading-[0.90] max-w-[860px] animate-in fade-in slide-in-from-bottom-4 duration-500 delay-75">
            Rent <span className="font-serif font-normal italic text-[0.95em]">any</span> car<br />
            across <span className="text-lime">Pakistan.</span>
          </h1>

          <p className="hero-sub text-w45 text-[17px] leading-[1.72] max-w-[440px] mt-6 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-150">
            Verified vehicles, clear pricing, instant WhatsApp booking — in 300+ cities nationwide.
          </p>

          <div className="hero-ctas flex flex-wrap gap-3 mt-9 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-200">
            <button
              onClick={() => document.getElementById('filters-area')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6.5 py-3.5 bg-lime text-ink rounded-full text-[14px] font-semibold hover:bg-[#d4ff1a] hover:shadow-[0_10px_30px_var(--color-lime-glow)] hover:-translate-y-0.5 transition-all"
            >
              Browse All Vehicles →
            </button>
            <Link
              href="/list-a-car"
              className="px-6.5 py-3.5 bg-transparent text-w70 border border-w20 rounded-full text-[14px] font-semibold hover:border-w45 hover:text-white transition-all"
            >
              List Your Fleet
            </Link>
          </div>

          {/* New Search Bar would go here if we were to inline it, but we have HeroFiltersSection below */}

          <div className="hero-stats flex flex-wrap gap-14 mt-16 pt-9 border-t border-w06 animate-in fade-in slide-in-from-bottom-4 duration-500 delay-300">
            <div>
              <div className="text-white text-[38px] font-black tracking-[-0.04em] leading-none">3,200<em className="not-italic text-lime">+</em></div>
              <div className="text-[12px] text-w45 mt-1 font-medium">Verified Vehicles</div>
            </div>
            <div>
              <div className="text-white text-[38px] font-black tracking-[-0.04em] leading-none">300<em className="not-italic text-lime">+</em></div>
              <div className="text-[12px] text-w45 mt-1 font-medium">Cities Nationwide</div>
            </div>
            <div>
              <div className="text-white text-[38px] font-black tracking-[-0.04em] leading-none">180<em className="not-italic text-lime">+</em></div>
              <div className="text-[12px] text-w45 mt-1 font-medium">Registered Agencies</div>
            </div>
            <div>
              <div className="text-white text-[38px] font-black tracking-[-0.04em] leading-none">PKR 3.5k</div>
              <div className="text-[12px] text-w45 mt-1 font-medium">Starting / Day</div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Filters Section ────────────────────────────────────────── */}
      <div id="filters-area" className="relative z-30">
        <div className="sticky top-[64px] z-50 w-full">
          <HeroFiltersSection
            initialVehicles={vehicles}
            cities={cities}
            vehicleTypes={vehicleTypes}
            onFilteredVehiclesChange={setFilteredVehicles}
          />
        </div>
        <HeroResults filteredVehicles={filteredVehicles} />
      </div>
    </div>
  );
}
