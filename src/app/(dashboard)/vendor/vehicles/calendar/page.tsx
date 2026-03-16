"use client";

import { useEffect, useState, useMemo } from "react";
import { useAuth } from "@/contexts/auth-context";
import {
    ChevronLeft, ChevronRight, Calendar as CalendarIcon,
    Car, Info, RefreshCw, Lock, Unlock, AlertCircle
} from "lucide-react";
import { cn } from "@/lib/utils";

// ── Types ─────────────────────────────────────────────────────
interface Vehicle {
    id: string;
    title: string;
}

interface AvailEvent {
    date: string; // ISO yyyy-mm-dd
    type: "BOOKED" | "BLOCKED";
    label?: string;
    vehicleId?: string;
}

// ── Calendar Component ────────────────────────────────────────

export default function VendorCalendarPage() {
    const { session, loading: authLoading } = useAuth();
    const [vehicles, setVehicles] = useState<Vehicle[]>([]);
    const [selectedVehicle, setSelectedVehicle] = useState<string>("ALL");
    const [events, setEvents] = useState<AvailEvent[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    // Month navigation
    const [currentDate, setCurrentDate] = useState(new Date());

    const monthName = currentDate.toLocaleString("default", { month: "long" });
    const year = currentDate.getFullYear();

    useEffect(() => {
        if (!authLoading && session) {
            fetchInitialData();
        }
    }, [authLoading, session]);

    const fetchInitialData = async () => {
        setLoading(true);
        try {
            const headers = { Authorization: `Bearer ${session?.access_token}` };
            const [vRes, bRes] = await Promise.all([
                fetch("/api/vendor/vehicles", { headers }),
                fetch("/api/vendor/bookings?status=CONFIRMED", { headers })
            ]);

            if (vRes.ok) {
                const data = await vRes.json();
                setVehicles(data.vehicles || []);
            }

            if (bRes.ok) {
                const bData = await bRes.json();
                const bookingEvents: AvailEvent[] = bData.bookings.flatMap((b: any) => {
                    if (!b.startDateTime || !b.endDateTime) return [];
                    const dates = [];
                    let curr = new Date(b.startDateTime);
                    const end = new Date(b.endDateTime);
                    while (curr <= end) {
                        dates.push({
                            date: curr.toISOString().split("T")[0],
                            type: "BOOKED" as const,
                            label: b.vehicle.title,
                            vehicleId: b.vehicleId
                        });
                        curr.setDate(curr.getDate() + 1);
                    }
                    return dates;
                });
                setEvents(bookingEvents);
            }
        } catch {
            setError("Failed to load calendar data.");
        } finally {
            setLoading(false);
        }
    };

    const daysInMonth = useMemo(() => {
        const start = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
        const end = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
        const prevMonthEnd = new Date(currentDate.getFullYear(), currentDate.getMonth(), 0);

        const days = [];
        const startDay = start.getDay(); // 0 (Sun) to 6 (Sat)

        // Previous month overlap
        for (let i = startDay - 1; i >= 0; i--) {
            days.push({
                num: prevMonthEnd.getDate() - i,
                month: "prev",
                date: new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, prevMonthEnd.getDate() - i)
            });
        }

        // Current month
        for (let i = 1; i <= end.getDate(); i++) {
            days.push({
                num: i,
                month: "current",
                date: new Date(currentDate.getFullYear(), currentDate.getMonth(), i)
            });
        }

        // Next month overlap
        const remaining = 42 - days.length;
        for (let i = 1; i <= remaining; i++) {
            days.push({
                num: i,
                month: "next",
                date: new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, i)
            });
        }

        return days;
    }, [currentDate]);

    const toggleMonth = (dir: number) => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + dir, 1));
    };

    const handleDateClick = async (date: Date) => {
        if (selectedVehicle === "ALL") {
            setError("Please select a specific vehicle to block/unblock dates.");
            setTimeout(() => setError(null), 3000);
            return;
        }

        const dateStr = date.toISOString().split("T")[0];
        const existing = events.find(e => e.date === dateStr && e.vehicleId === selectedVehicle);

        if (existing?.type === "BOOKED") return; // Cannot modify confirmed bookings

        if (existing) {
            // Unblock date logic
            setEvents(evs => evs.filter(e => !(e.date === dateStr && e.vehicleId === selectedVehicle)));
        } else {
            // Block date logic
            const vehicle = vehicles.find(v => v.id === selectedVehicle);
            setEvents(evs => [...evs, { 
                date: dateStr, 
                type: "BLOCKED", 
                label: "Blocked",
                vehicleId: selectedVehicle
            }]);
        }
    };

    if (loading && !vehicles.length) {
        return (
            <div className="p-8 animate-pulse space-y-8">
                <div className="h-20 bg-white/06 rounded-[18px]" />
                <div className="h-[500px] bg-white/06 rounded-[18px]" />
            </div>
        );
    }

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">

            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-[28px] font-black tracking-tight text-white leading-tight">Availability Calendar</h1>
                    <p className="text-[14px] text-white/45 mt-1 font-medium">
                        Block dates when your vehicle is unavailable. Confirmed bookings appear automatically.
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <select
                        value={selectedVehicle}
                        onChange={(e) => setSelectedVehicle(e.target.value)}
                        className="bg-[#1e2012] border border-white/10 rounded-xl px-4 py-2 text-[13px] text-white focus:border-lime/40 outline-none min-w-[200px]"
                    >
                        <option value="ALL">All Vehicles</option>
                        {vehicles.map(v => <option key={v.id} value={v.id}>{v.title}</option>)}
                    </select>
                    <button onClick={fetchInitialData} className="w-10 h-10 rounded-full bg-white/04 border border-white/08 flex items-center justify-center text-white/40 hover:text-white transition-all">
                        <RefreshCw className={cn("h-4 w-4", loading && "animate-spin")} />
                    </button>
                </div>
            </div>

            {/* Main Calendar View */}
            <div className="bg-[#17190e] border border-white/06 rounded-[18px] overflow-hidden">
                {/* Calendar Header */}
                <div className="flex items-center justify-between p-5 border-b border-white/06">
                    <button
                        onClick={() => toggleMonth(-1)}
                        className="w-10 h-10 rounded-xl bg-[#1e2012] border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all"
                    >
                        <ChevronLeft className="h-5 w-5" />
                    </button>
                    <div className="text-[20px] font-black tracking-tight text-white">
                        {monthName} {year}
                    </div>
                    <button
                        onClick={() => toggleMonth(1)}
                        className="w-10 h-10 rounded-xl bg-[#1e2012] border border-white/10 flex items-center justify-center text-white/70 hover:text-white transition-all"
                    >
                        <ChevronRight className="h-5 w-5" />
                    </button>
                </div>

                {/* Days Header */}
                <div className="grid grid-cols-7 border-b border-white/06">
                    {["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].map(d => (
                        <div key={d} className="py-3 text-center text-[11px] font-bold text-white/20 uppercase tracking-[0.1em]">
                            {d}
                        </div>
                    ))}
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7">
                    {daysInMonth.map((day, i) => {
                        const dateStr = day.date.toISOString().split("T")[0];
                        const dayEvents = events.filter(e => 
                            e.date === dateStr && 
                            (selectedVehicle === "ALL" || e.vehicleId === selectedVehicle)
                        );
                        const isToday = new Date().toDateString() === day.date.toDateString();
                        const hasBooked = dayEvents.some(e => e.type === "BOOKED");
                        const hasBlocked = dayEvents.some(e => e.type === "BLOCKED");

                        return (
                            <div
                                key={i}
                                onClick={() => handleDateClick(day.date)}
                                className={cn(
                                    "min-h-[100px] p-3 border-r border-b border-white/06 group cursor-pointer transition-all hover:bg-white/[0.02]",
                                    day.month !== "current" && "opacity-25",
                                    hasBlocked && "bg-red-500/[0.04]",
                                    hasBooked && "bg-green-500/[0.04]",
                                    isToday && "bg-lime/[0.03]",
                                    (i + 1) % 7 === 0 && "border-r-0"
                                )}
                            >
                                <div className={cn(
                                    "text-[13px] font-bold mb-2",
                                    isToday ? "text-lime" : "text-white/45",
                                    day.month !== "current" && "text-white/10"
                                )}>
                                    {day.num}
                                </div>

                                <div className="space-y-1">
                                    {dayEvents.map((event, idx) => (
                                        <div key={idx} className={cn(
                                            "text-[10px] font-bold px-2 py-1 rounded-[4px] leading-tight flex items-center gap-1.5",
                                            event.type === "BOOKED" ? "bg-green-500/10 text-green-500" : "bg-red-500/10 text-red-500"
                                        )}>
                                            <div className={cn("w-1.5 h-1.5 rounded-full shrink-0", event.type === "BOOKED" ? "bg-green-500" : "bg-red-500")} />
                                            <span className="truncate">{event.label}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Legend */}
                <div className="p-5 flex flex-wrap items-center gap-6 border-t border-white/06">
                    <div className="flex items-center gap-2 text-[12px] text-white/45">
                        <div className="w-2.5 h-2.5 rounded-[3px] bg-green-500/30 border border-green-500" />
                        Confirmed Booking
                    </div>
                    <div className="flex items-center gap-2 text-[12px] text-white/45">
                        <div className="w-2.5 h-2.5 rounded-[3px] bg-red-500/30 border border-red-500" />
                        Blocked (by you)
                    </div>
                    <div className="flex items-center gap-2 text-[12px] text-white/45">
                        <div className="w-2.5 h-2.5 rounded-[3px] bg-lime/20 border border-lime" />
                        Today
                    </div>
                    <div className="ml-auto">
                        <button className="px-5 py-2 rounded-full bg-lime text-ink text-[12px] font-bold hover:bg-[#d4ff1a] transition-all">
                            + Block Dates
                        </button>
                    </div>
                </div>
            </div>

            {/* Tip Box */}
            <div className="bg-[#17190e] border border-white/06 rounded-[18px] p-5 flex items-start gap-4">
                <div className="w-10 h-10 rounded-full bg-lime/10 flex items-center justify-center text-xl shrink-0">💡</div>
                <div>
                    <h4 className="text-[14px] font-bold text-white mb-1">How to block dates</h4>
                    <p className="text-[13px] text-white/45 leading-relaxed">
                        Click any available date on the calendar to toggle it blocked. Click a blocked date to unblock it.
                        Confirmed booking dates appear automatically and cannot be modified from here.
                    </p>
                </div>
            </div>
        </div>
    );
}
