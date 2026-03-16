"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/image";
import {
    Calendar, MapPin, MessageSquare, Phone,
    ChevronRight, Clock, CheckCircle2, AlertCircle,
    Info, ExternalLink
} from "lucide-react";
import { cn } from "@/lib/utils";

// Mock data based on the HTML
const MOCK_BOOKINGS = [
    {
        id: "RN-882190",
        date: "March 15, 2026",
        status: "active",
        statusLabel: "Booking Confirmed",
        vehicle: {
            name: "Toyota Corolla GLI (Automatic)",
            image: "https://images.unsplash.com/photo-1623859605075-24da3bbd8034?auto=format&fit=crop&q=80&w=400",
            year: 2023,
            location: "DHA Phase 6, Karachi",
            type: "Self Drive",
            price: "8,500"
        },
        agency: {
            name: "Hamdan Car Rentals",
            phone: "+92 312 0000000",
            verified: true
        },
        timeline: [
            { step: "Requested", status: "completed", date: "Mar 12, 10:30 AM" },
            { step: "Confirmed", status: "completed", date: "Mar 12, 11:15 AM" },
            { step: "Pick Up", status: "upcoming", date: "Mar 15, 09:00 AM" },
            { step: "Drop Off", status: "pending", date: "Mar 18, 09:00 PM" },
            { step: "Completed", status: "pending", date: "—" }
        ],
        dates: "15 Mar - 18 Mar (3 Days)",
        total: "25,500"
    },
    {
        id: "RN-881044",
        date: "March 12, 2026",
        status: "pending",
        statusLabel: "Pending Approval",
        vehicle: {
            name: "Honda Civic RS (Turbo)",
            image: "https://images.unsplash.com/photo-1594502184342-2e12f877aa73?auto=format&fit=crop&q=80&w=400",
            year: 2024,
            location: "Gulshan-e-Iqbal, Karachi",
            type: "With Driver",
            price: "15,000"
        },
        agency: {
            name: "Premium Rides KHI",
            phone: "+92 300 1234567",
            verified: true
        },
        timeline: [
            { step: "Requested", status: "completed", date: "Mar 12, 02:45 PM" },
            { step: "Confirmed", status: "active", date: "Awaiting Agency..." },
            { step: "Pick Up", status: "pending", date: "—" },
            { step: "Drop Off", status: "pending", date: "—" },
            { step: "Completed", status: "pending", date: "—" }
        ],
        dates: "20 Mar - 21 Mar (1 Day)",
        total: "15,000"
    }
];

export default function BookingsPage() {
    const [activeTab, setActiveTab] = useState("all");

    const tabs = [
        { id: "all", label: "All Bookings" },
        { id: "upcoming", label: "Upcoming" },
        { id: "pending", label: "Pending" },
        { id: "completed", label: "Completed" }
    ];

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Filter Tabs */}
            <div className="flex items-center gap-1.5 p-1 bg-ink3 rounded-xl border border-white/06 w-fit">
                {tabs.map(tab => (
                    <button
                        key={tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={cn(
                            "px-5 py-2.5 rounded-lg text-[13px] font-bold transition-all",
                            activeTab === tab.id
                                ? "bg-white/10 text-white shadow-lg"
                                : "text-white/45 hover:text-white/70"
                        )}
                    >
                        {tab.label}
                    </button>
                ))}
            </div>

            {/* Bookings List */}
            <div className="space-y-6">
                {MOCK_BOOKINGS.map((booking) => (
                    <div
                        key={booking.id}
                        className="bg-ink2 border border-white/06 rounded-2xl overflow-hidden group hover:border-lime/30 transition-all duration-500"
                    >
                        {/* Header Section */}
                        <div className="p-6 border-b border-white/03 flex flex-col md:flex-row md:items-center justify-between gap-4">
                            <div className="flex items-center gap-4">
                                <div className="text-[12px] font-bold text-white/30 uppercase tracking-widest px-3 py-1 bg-white/03 rounded-lg border border-white/06">
                                    ID: {booking.id}
                                </div>
                                <div className="text-[13px] text-white/45 font-medium flex items-center gap-2">
                                    <Clock size={14} /> Created on {booking.date}
                                </div>
                            </div>
                            <div className={cn(
                                "inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[12px] font-black uppercase tracking-wider",
                                booking.status === "active" ? "bg-success/10 text-success border border-success/20" : "bg-warning/10 text-warning border border-warning/20"
                            )}>
                                <span className={cn("w-2 h-2 rounded-full animate-pulse", booking.status === "active" ? "bg-success" : "bg-warning")} />
                                {booking.statusLabel}
                            </div>
                        </div>

                        {/* Main Content Info */}
                        <div className="p-8 grid grid-cols-1 lg:grid-cols-[220px_1fr_260px] gap-8">
                            {/* Vehicle Image */}
                            <div className="relative aspect-[4/3] rounded-xl overflow-hidden border border-white/10 shadow-xl group-hover:border-lime/20 transition-all">
                                <Image
                                    src={booking.vehicle.image}
                                    alt={booking.vehicle.name}
                                    fill
                                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                                />
                                <div className="absolute top-2 left-2 px-2 py-1 bg-ink/80 backdrop-blur-md border border-white/10 rounded-md text-[10px] font-bold uppercase tracking-wider text-lime">
                                    {booking.vehicle.type}
                                </div>
                            </div>

                            {/* Details */}
                            <div className="space-y-6">
                                <div>
                                    <h3 className="text-[22px] font-black tracking-tight mb-2 group-hover:text-lime transition-colors">
                                        {booking.vehicle.name} <span className="text-white/20 font-bold ml-1">{booking.vehicle.year}</span>
                                    </h3>
                                    <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-white/45">
                                        <div className="flex items-center gap-2">
                                            <Calendar size={14} className="text-lime" />
                                            <span className="text-white/70 font-semibold">{booking.dates}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <MapPin size={14} />
                                            {booking.vehicle.location}
                                        </div>
                                    </div>
                                </div>

                                {/* Agency Card */}
                                <div className="p-4 bg-ink3/50 rounded-xl border border-white/06 flex items-center justify-between">
                                    <div className="flex items-center gap-3">
                                        <div className="w-10 h-10 rounded-full bg-lime-dim border border-lime/20 flex items-center justify-center text-lime font-bold">
                                            {booking.agency.name[0]}
                                        </div>
                                        <div>
                                            <div className="text-[14px] font-bold flex items-center gap-1.5">
                                                {booking.agency.name}
                                                {booking.agency.verified && <CheckCircle2 size={14} className="text-info" />}
                                            </div>
                                            <div className="text-[12px] text-white/30 font-medium tracking-tight">Verified Agency</div>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-2">
                                        <button className="w-9 h-9 border border-white/06 rounded-lg flex items-center justify-center text-white/45 hover:text-lime hover:border-lime/30 transition-all">
                                            <Phone size={16} />
                                        </button>
                                        <button className="h-9 px-4 bg-success/10 border border-success/20 rounded-lg flex items-center gap-2 text-[12px] font-bold text-success hover:bg-success/20 transition-all">
                                            <MessageSquare size={14} /> WhatsApp
                                        </button>
                                    </div>
                                </div>
                            </div>

                            {/* Summary Card */}
                            <div className="bg-ink3 rounded-xl p-6 border border-white/06 flex flex-col justify-between">
                                <div className="space-y-4">
                                    <div className="flex items-center justify-between text-[14px]">
                                        <span className="text-white/45">Daily rate</span>
                                        <span className="text-white/70 font-bold">PKR {booking.vehicle.price}</span>
                                    </div>
                                    <div className="flex items-center justify-between text-[14px]">
                                        <span className="text-white/45">RentNowPK Fee</span>
                                        <span className="text-white/70 font-bold">Included</span>
                                    </div>
                                    <div className="h-px bg-white/06" />
                                    <div className="flex items-center justify-between">
                                        <span className="text-[13px] font-black uppercase text-lime tracking-widest">Total Pay</span>
                                        <span className="text-[20px] font-black">PKR {booking.total}</span>
                                    </div>
                                </div>
                                <div className="grid grid-cols-1 gap-2 mt-6">
                                    <button className="w-full bg-white/06 hover:bg-white/10 text-white font-bold py-3 pt-2.5 rounded-xl text-[13px] transition-all flex items-center justify-center gap-2">
                                        View Invoice <ExternalLink size={14} className="opacity-40" />
                                    </button>
                                </div>
                            </div>
                        </div>

                        {/* Timeline Step Section */}
                        <div className="bg-ink3/30 border-t border-white/06 p-8 lg:px-24">
                            <div className="relative">
                                {/* Long Bar */}
                                <div className="absolute top-4 left-0 right-0 h-[2px] bg-white/06 rounded-full" />

                                <div className="relative z-10 flex justify-between">
                                    {booking.timeline.map((item, idx) => (
                                        <div key={idx} className="flex flex-col items-center gap-3">
                                            <div className={cn(
                                                "w-8 h-8 rounded-full border-2 flex items-center justify-center transition-all duration-500",
                                                item.status === "completed"
                                                    ? "bg-lime border-lime text-ink shadow-[0_0_15px_rgba(200,255,0,0.3)]"
                                                    : item.status === "active"
                                                        ? "bg-white/10 border-lime text-lime animate-pulse"
                                                        : "bg-ink border-white/10 text-white/20"
                                            )}>
                                                {item.status === "completed" ? (
                                                    <CheckCircle2 size={16} />
                                                ) : (
                                                    <span className="text-[11px] font-black">{idx + 1}</span>
                                                )}
                                            </div>
                                            <div className="text-center space-y-1">
                                                <div className={cn(
                                                    "text-[12px] font-black uppercase tracking-wider",
                                                    item.status === "completed" ? "text-white" : item.status === "active" ? "text-lime" : "text-white/20"
                                                )}>
                                                    {item.step}
                                                </div>
                                                <div className="text-[10px] text-white/45 font-medium whitespace-nowrap">
                                                    {item.date}
                                                </div>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>

                        {/* Quick Tips */}
                        <div className="p-4 bg-lime/03 flex items-center gap-3 border-t border-white/03">
                            <Info size={14} className="text-lime" />
                            <p className="text-[12px] text-white/30 font-medium">
                                {booking.status === "active"
                                    ? "Reach the location by 8:45 AM for smooth hand-over. Keep your original CNIC and License ready."
                                    : "The agency usually responds within 15-30 minutes during business hours."}
                            </p>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
