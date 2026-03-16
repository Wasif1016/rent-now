"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  ChevronRight, MapPin, Star, CheckCircle2,
  ArrowRight, MessageSquare, Info, Filter,
  LayoutGrid, List, ChevronDown
} from "lucide-react";
import { cn } from "@/lib/utils";
import { SearchFiltersHorizontal } from "./city-search-horizontal";
import { VehicleCard } from "@/components/search/vehicle-card-redesigned";

export interface CityLandingPageProps {
  city: string;
  keyword: string;
  cityName?: string;
  cityStats?: {
    vehiclesCount: number;
    vendorsCount: number;
    routesCount: number;
  };
  towns?: any[];
  vehicles?: any[];
}

export function CityLandingPage({
  city,
  keyword,
  cityName = "Karachi",
  cityStats = { vehiclesCount: 156, vendorsCount: 32, routesCount: 45 },
  towns = [],
  vehicles = []
}: CityLandingPageProps) {
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [activeArea, setActiveArea] = useState("All Areas");
  const [activeType, setActiveType] = useState("All Types");

  const areaPills = ["All Areas", ...towns.map(t => t.name)];
  const typePills = ["All Types", "Self Drive", "With Driver", "Luxury", "Standard"];

  return (
    <main className="min-h-screen bg-ink text-white font-sans selection:bg-lime selection:text-ink">
      {/* 1. Hero Section */}
      <div className="relative pt-32 pb-20 overflow-hidden">
        {/* Background Ambient Glows */}
        <div className="absolute top-[-200px] left-[-100px] w-[600px] h-[600px] bg-lime-dim/10 blur-[120px] rounded-full pointer-events-none" />
        <div className="absolute top-[10%] right-[-100px] w-[500px] h-[500px] bg-info/05 blur-[120px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          {/* Breadcrumbs */}
          <div className="flex items-center gap-2 text-[12px] font-bold uppercase tracking-widest text-white/30 mb-10">
            <Link href="/" className="hover:text-lime transition-colors">Home</Link>
            <ChevronRight size={12} className="opacity-20" />
            <Link href="/cities" className="hover:text-lime transition-colors">Cities</Link>
            <ChevronRight size={12} className="opacity-20" />
            <span className="text-white/60">{cityName}</span>
          </div>

          <div className="max-w-[1060px] mx-auto">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-12 mb-16">
              <div className="space-y-6">
                <h1 className="text-[56px] md:text-[84px] font-black tracking-tight leading-[0.95] font-serif uppercase italic">
                  Rent <span className="text-lime not-italic font-black">Cars</span> <br />
                  <span className="text-white/20 mr-4">in</span> {cityName}
                </h1>
                <p className="text-[18px] md:text-[20px] text-white/45 max-w-2xl leading-relaxed font-medium">
                  Compare prices from {cityStats.vendorsCount} verified local agencies and book the perfect ride for your trip in {cityName}.
                </p>
              </div>

              {/* City Stats Chips */}
              <div className="flex flex-wrap gap-3">
                <div className="px-6 py-4 bg-white/03 border border-white/06 rounded-2xl backdrop-blur-md">
                  <div className="text-[24px] font-black leading-none mb-1">{cityStats.vehiclesCount}+</div>
                  <div className="text-[11px] font-bold text-white/30 uppercase tracking-widest">Listings</div>
                </div>
                <div className="px-6 py-4 bg-white/03 border border-white/06 rounded-2xl backdrop-blur-md">
                  <div className="text-[24px] font-black leading-none mb-1">4.9/5</div>
                  <div className="text-[11px] font-bold text-white/30 uppercase tracking-widest">Avg Rating</div>
                </div>
              </div>
            </div>

            {/* Search Bar Wrapper */}
            <SearchFiltersHorizontal city={cityName} />
          </div>
        </div>
      </div>

      {/* 2. Listings Filter Section */}
      <section className="bg-ink2 border-y border-white/06 py-10 sticky top-[64px] z-[90] backdrop-blur-xl">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-[1060px] mx-auto flex flex-col gap-8">
            {/* Area Pills */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-[11px] font-black uppercase tracking-widest text-white/20">
                <MapPin size={12} /> Filter by Area
              </div>
              <div className="flex flex-wrap gap-2">
                {areaPills.map(pill => (
                  <button
                    key={pill}
                    onClick={() => setActiveArea(pill)}
                    className={cn(
                      "px-5 py-2 rounded-full text-[13px] font-bold border transition-all",
                      activeArea === pill
                        ? "bg-lime border-lime text-ink shadow-[0_4px_12px_rgba(200,255,0,0.2)]"
                        : "bg-ink border-white/06 text-white/45 hover:border-white/20 hover:text-white"
                    )}
                  >
                    {pill}
                  </button>
                ))}
              </div>
            </div>

            {/* Secondary Filter Line */}
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 border-t border-white/03 pt-8">
              <div className="flex items-center gap-3">
                {typePills.map(pill => (
                  <button
                    key={pill}
                    onClick={() => setActiveType(pill)}
                    className={cn(
                      "text-[14px] font-bold px-1 transition-all relative pb-2",
                      activeType === pill ? "text-white" : "text-white/20 hover:text-white/40"
                    )}
                  >
                    {pill}
                    {activeType === pill && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-lime rounded-full" />}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-4">
                <div className="flex items-center bg-ink border border-white/06 rounded-lg p-1">
                  <button
                    onClick={() => setViewMode("grid")}
                    className={cn("p-2 rounded-md transition-all", viewMode === "grid" ? "bg-white/10 text-white" : "text-white/20")}
                  >
                    <LayoutGrid size={16} />
                  </button>
                  <button
                    onClick={() => setViewMode("list")}
                    className={cn("p-2 rounded-md transition-all", viewMode === "list" ? "bg-white/10 text-white" : "text-white/20")}
                  >
                    <List size={16} />
                  </button>
                </div>
                <div className="text-[13px] font-medium text-white/30 italic">Showing {vehicles.length || 24} vehicles</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Results Grid */}
      <section className="py-20">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-[1060px] mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {/* In a real app we'd map over 'vehicles' */}
              {vehicles.length > 0 ? (
                vehicles.map((v: any) => <VehicleCard key={v.id} vehicle={v} />)
              ) : (
                // Fallback mock cards for visual check
                Array.from({ length: 6 }).map((_, i) => (
                  <div key={i} className="animate-pulse bg-white/03 border border-white/06 rounded-[28px] h-[480px]" />
                ))
              )}
            </div>

            {/* Pagination */}
            <div className="mt-20 flex justify-center">
              <button className="flex items-center gap-3 px-10 py-4 bg-white/06 hover:bg-white/10 border border-white/10 text-white font-black rounded-full text-[14px] transition-all group">
                Load More Vehicles
                <ArrowRight size={18} className="text-lime group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Why Rent in [City] Info */}
      <section className="py-32 bg-ink2 border-y border-white/06 relative overflow-hidden">
        <div className="absolute bottom-[-100px] right-[-100px] w-[600px] h-[600px] bg-lime-dim/05 blur-[120px] rounded-full pointer-events-none" />

        <div className="container mx-auto px-6 lg:px-12 relative z-10">
          <div className="max-w-[1060px] mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <div className="space-y-10">
                <div className="inline-block px-4 py-2 bg-lime-dim/10 border border-lime/20 rounded-xl text-lime text-[13px] font-black uppercase tracking-widest">
                  Premium Service
                </div>
                <h2 className="text-[42px] font-black tracking-tight leading-[1.1]">
                  Why Rent a Car in <span className="text-lime">{cityName}</span> with RentNowPK?
                </h2>
                <p className="text-[18px] text-white/45 leading-relaxed">
                  We offer the most seamless car rental experience in {cityName}, connecting you directly with the city&apos;s most reputable rental agencies.
                </p>
                <div className="space-y-6">
                  {[
                    { title: "No Booking Fee", desc: "Pay what the agency quotes. No hidden platform charges." },
                    { title: "Direct WhatsApp", desc: "Easily communicate with vendors via WhatsApp." },
                    { title: "Verified Listings", desc: "Every car is inspected and verified for safety." }
                  ].map((item, i) => (
                    <div key={i} className="flex gap-5">
                      <div className="w-12 h-12 bg-lime rounded-2xl flex items-center justify-center shrink-0 shadow-lg">
                        <CheckCircle2 className="text-ink" size={24} />
                      </div>
                      <div>
                        <div className="text-[20px] font-black mb-1">{item.title}</div>
                        <div className="text-[15px] text-white/30 font-medium">{item.desc}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="relative aspect-square">
                <div className="absolute inset-[10%] border-2 border-white/06 rounded-[40px] rotate-6" />
                <div className="absolute inset-[10%] border-2 border-lime/30 rounded-[40px] -rotate-3" />
                <Image
                  src="https://images.unsplash.com/photo-1614200171360-1d9ad26ec970?auto=format&fit=crop&q=80&w=800"
                  alt="City rental service"
                  fill
                  className="object-cover rounded-[40px] shadow-2xl relative z-20 grayscale brightness-75 hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. FAQ Section */}
      <section className="py-32">
        <div className="container mx-auto px-6 lg:px-12">
          <div className="max-w-[700px] mx-auto">
            <div className="text-center mb-16 space-y-4">
              <h2 className="text-[42px] font-black tracking-tight leading-[1.1]">Common Questions</h2>
              <p className="text-[16px] text-white/30 font-medium italic">Everything you need to know about renting in {cityName}</p>
            </div>

            <div className="space-y-4">
              {[
                { q: "How much does a car rental cost in Karachi?", a: "Prices start from PKR 5,000/day for economy sedans and can go up to PKR 50,000/day for luxury SUVs." },
                { q: "Is a driver included in the price?", a: "You can choose both 'Self Drive' and 'With Driver' options on our platform." },
                { q: "What documents are required?", a: "For self-drive, you typically need a valid CNIC, a permanent driving license, and a security deposit." },
                { q: "Can I book for intercity travel?", a: "Yes, many vendors allow taking the cars out of city with adjusted daily rates." }
              ].map((faq, i) => (
                <details key={i} className="group bg-ink3 border border-white/06 rounded-2xl overflow-hidden cursor-pointer hover:border-white/20 transition-all">
                  <summary className="flex items-center justify-between p-8 font-black text-[18px] list-none">
                    {faq.q}
                    <ChevronDown className="text-lime group-open:rotate-180 transition-transform" size={20} />
                  </summary>
                  <div className="px-8 pb-8 text-[15px] leading-relaxed text-white/45 font-medium border-t border-white/03 pt-6">
                    {faq.a}
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
