"use client";

import { useState } from "react";
import {
    MapPin, Calendar, Users,
    Search, ChevronDown, UserCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchFiltersHorizontalProps {
    city: string;
    onSearch?: (filters: any) => void;
}

export function SearchFiltersHorizontal({ city }: SearchFiltersHorizontalProps) {
    const [driverOption, setDriverOption] = useState("Self Drive");
    const [isDropdownOpen, setIsDropdownOpen] = useState(false);

    return (
        <div className="w-full max-w-[1060px] mx-auto relative z-[100]">
            <div className="bg-ink3/80 backdrop-blur-2xl border border-white/06 rounded-2xl md:rounded-full p-2 md:pl-8 flex flex-col md:flex-row items-center gap-4 shadow-2xl">

                {/* Location Input */}
                <div className="flex-1 flex items-center gap-4 w-full px-4 md:px-0">
                    <MapPin className="text-lime shrink-0" size={20} />
                    <div className="flex flex-col">
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/30 truncate">Pick-up Area</span>
                        <input
                            type="text"
                            placeholder={`Search areas in ${city}...`}
                            className="bg-transparent border-none outline-none text-[15px] font-bold text-white placeholder:text-white/20 w-full"
                        />
                    </div>
                </div>

                <div className="hidden md:block w-px h-10 bg-white/06" />

                {/* Date Selection */}
                <div className="flex-1 flex items-center gap-4 w-full px-4 md:px-0">
                    <Calendar className="text-lime shrink-0" size={20} />
                    <div className="flex flex-col">
                        <span className="text-[10px] font-black uppercase tracking-widest text-white/30">Dates</span>
                        <span className="text-[15px] font-bold text-white/40 truncate cursor-pointer hover:text-white transition-colors">Select Dates</span>
                    </div>
                </div>

                <div className="hidden md:block w-px h-10 bg-white/06" />

                {/* Driver Option Dropdown */}
                <div className="flex-1 relative w-full px-4 md:px-0">
                    <button
                        onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                        className="flex items-center gap-4 w-full text-left group"
                    >
                        <UserCircle className="text-lime shrink-0" size={20} />
                        <div className="flex flex-col flex-1">
                            <span className="text-[10px] font-black uppercase tracking-widest text-white/30">Rental Type</span>
                            <div className="flex items-center justify-between gap-2">
                                <span className="text-[15px] font-bold text-white">{driverOption}</span>
                                <ChevronDown className={cn("text-white/20 transition-transform", isDropdownOpen && "rotate-180")} size={14} />
                            </div>
                        </div>
                    </button>

                    {isDropdownOpen && (
                        <div className="absolute top-full left-0 right-0 mt-4 bg-ink2 border border-white/10 rounded-2xl overflow-hidden shadow-2xl animate-in fade-in slide-in-from-top-2 duration-300 z-[1000]">
                            {["Self Drive", "With Driver", "Intercity"].map((opt) => (
                                <button
                                    key={opt}
                                    onClick={() => {
                                        setDriverOption(opt);
                                        setIsDropdownOpen(false);
                                    }}
                                    className={cn(
                                        "w-full text-left px-6 py-4 text-[14px] font-bold transition-all border-b border-white/03 last:border-none",
                                        driverOption === opt ? "bg-lime text-ink" : "text-white/60 hover:bg-white/03 hover:text-white"
                                    )}
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>
                    )}
                </div>

                {/* Search Button */}
                <button className="w-full md:w-auto px-10 py-4 md:py-4 bg-lime text-ink font-black rounded-xl md:rounded-full text-[14px] hover:bg-[#d4ff1a] transition-all hover:scale-[1.02] active:scale-[0.98] shadow-[0_8px_24px_rgba(200,255,0,0.15)] flex items-center justify-center gap-3">
                    <Search size={18} /> Search
                </button>
            </div>
        </div>
    );
}
