"use client";

import { useState, useEffect } from "react";
import { MapPin, Search, Loader2, Pencil, ExternalLink, Trash2 } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/auth-context";
import { CityModal } from "@/components/admin/city-modal";
import { cn } from "@/lib/utils";

export default function CitiesAdminPage() {
    const { session } = useAuth();
    const [cities, setCities] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [modalOpen, setModalOpen] = useState(false);
    const [editingCity, setEditingCity] = useState<any>(null);

    const fetchCities = async () => {
        if (!session?.access_token) return;
        setLoading(true);
        try {
            const res = await fetch("/api/admin/cities", {
                headers: { Authorization: `Bearer ${session.access_token}` }
            });
            if (res.ok) {
                const data = await res.json();
                setCities(data);
            }
        } catch (err) {
            console.error("Failed to fetch cities", err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchCities();
    }, [session]);

    const handleAddCity = async (data: any) => {
        if (!session?.access_token) return;
        const res = await fetch("/api/admin/cities", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${session.access_token}`
            },
            body: JSON.stringify(data)
        });
        if (res.ok) {
            fetchCities();
        } else {
            const err = await res.json();
            alert(err.error || "Failed to add city");
            throw new Error(err.error);
        }
    };

    const handleEditCity = async (data: any) => {
        if (!session?.access_token || !editingCity) return;
        const res = await fetch(`/api/admin/cities/${editingCity.id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
                Authorization: `Bearer ${session.access_token}`
            },
            body: JSON.stringify(data)
        });
        if (res.ok) {
            fetchCities();
        } else {
            const err = await res.json();
            alert(err.error || "Failed to update city");
            throw new Error(err.error);
        }
    };

    const handleDeleteCity = async (id: string) => {
        if (!session?.access_token || !confirm("Are you sure you want to delete this city?")) return;
        const res = await fetch(`/api/admin/cities/${id}`, {
            method: "DELETE",
            headers: { Authorization: `Bearer ${session.access_token}` }
        });
        if (res.ok) {
            fetchCities();
        } else {
            const err = await res.json();
            alert(err.error || "Failed to delete city");
        }
    };

    const topPerformer = [...cities].sort((a, b) => (b._count?.vehicles || 0) - (a._count?.vehicles || 0))[0];

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <CityModal 
                isOpen={modalOpen}
                onClose={() => {
                    setModalOpen(false);
                    setEditingCity(null);
                }}
                onConfirm={editingCity ? handleEditCity : handleAddCity}
                initialData={editingCity}
            />

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-[22px]">
                <div>
                    <h1 className="font-sans text-[24px] font-black tracking-tight text-white leading-tight">City Performance</h1>
                    <p className="text-[14px] text-white/45 mt-1">Vehicle supply, search volume, and localized SEO health</p>
                </div>
                <button 
                    onClick={() => setModalOpen(true)}
                    className="bg-lime text-ink px-[18px] py-[9px] rounded-full text-[13px] font-bold hover:bg-[#d4ff1a] transition-all flex items-center gap-1.5 shadow-[0_4px_14px_rgba(200,255,0,0.15)]"
                >
                    <MapPin className="h-4 w-4" /> Add New City
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <div className="bg-ink3 border border-white/06 rounded-[24px] p-5">
                    <div className="text-[10px] font-bold text-white/45 uppercase tracking-[0.1em] mb-2.5">Active Cities</div>
                    <div className="font-sans text-[28px] font-black tracking-[-0.04em] leading-none text-white mb-1.5">{cities.length}</div>
                </div>
                <div className="bg-ink3 border border-white/06 rounded-[24px] p-5">
                    <div className="text-[10px] font-bold text-white/45 uppercase tracking-[0.1em] mb-2.5 flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-lime"></span> Top Performer</div>
                    <div className="font-sans text-[28px] font-black tracking-[-0.04em] leading-none text-lime mb-1.5">{topPerformer?.name || "N/A"}</div>
                    <div className="text-[12px] text-white/45">Most vehicles listed in this city</div>
                </div>
                <div className="bg-ink3 border border-amber-500/30 bg-amber-500/05 rounded-[24px] p-5">
                    <div className="text-[10px] font-bold text-amber-500 uppercase tracking-[0.1em] mb-2.5">Needs Supply</div>
                    <div className="font-sans text-[28px] font-black tracking-[-0.04em] leading-none text-amber-500 mb-1.5">
                        {cities.find(c => (c._count?.vehicles || 0) < 10)?.name || "N/A"}
                    </div>
                    <div className="text-[12px] text-amber-500/80">Fewer than 10 vehicles available</div>
                </div>
            </div>

            {/* Main Table */}
            <div className="bg-ink3 border border-white/06 rounded-[24px] overflow-hidden overflow-x-auto mt-6">
                {loading ? (
                    <div className="flex items-center justify-center py-20">
                        <Loader2 className="w-8 h-8 text-lime animate-spin" />
                    </div>
                ) : (
                    <table className="w-full text-left border-collapse min-w-[1000px]">
                        <thead>
                            <tr>
                                <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[14px_20px] border-b border-white/06 font-sans">City</th>
                                <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[14px_20px] border-b border-white/06 font-sans">Status</th>
                                <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[14px_20px] border-b border-white/06 font-sans">Vehicles</th>
                                <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[14px_20px] border-b border-white/06 font-sans">Est. MTD Bookings</th>
                                <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[14px_20px] border-b border-white/06 font-sans">SEO Health</th>
                                <th className="text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 p-[14px_20px] border-b border-white/06 font-sans text-right">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {cities.map((city: any, i) => (
                                <tr key={city.id} className="border-b border-white/06 last:border-0 hover:bg-white/03 transition-colors">
                                    <td className="p-[16px_20px]">
                                        <div className="font-bold text-white text-[14px]">{city.name}</div>
                                        <div className="text-[11px] text-white/45 mt-0.5">/{city.slug}</div>
                                    </td>
                                    <td className="p-[16px_20px]">
                                        {city.isActive ? (
                                            <span className="bg-green-500/10 text-green-500 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest flex items-center gap-1 w-fit"><span className="w-1.5 h-1.5 rounded-full bg-green-500" /> Live</span>
                                        ) : (
                                            <span className="bg-white/10 text-white/45 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-widest inline-block">Draft</span>
                                        )}
                                    </td>
                                    <td className="p-[16px_20px]">
                                        <div className="font-bold text-white text-[14px]">{city._count?.vehicles || 0}</div>
                                        {(city._count?.vehicles || 0) < 10 && <div className="text-[11px] text-amber-500 font-bold mt-0.5 whitespace-nowrap">⚠️ Needs supply</div>}
                                    </td>
                                    <td className="p-[16px_20px]">
                                        <div className="font-bold text-lime text-[14px]">{Math.floor((city._count?.vehicles || 0) * 0.45)}</div>
                                    </td>
                                    <td className="p-[16px_20px]">
                                        <div className="w-full bg-ink5 rounded-full h-1.5 overflow-hidden max-w-[120px] mb-1">
                                            <div className={cn("h-full rounded-full", (city._count?.vehicles || 0) < 5 ? 'bg-amber-500' : 'bg-lime')} style={{ width: (city._count?.vehicles || 0) < 5 ? '40%' : '95%' }} />
                                        </div>
                                        <div className="text-[11px] text-white/45">{(city._count?.vehicles || 0) < 5 ? 'Low data' : 'Optimized'}</div>
                                    </td>
                                    <td className="p-[16px_20px] text-right">
                                        <div className="flex items-center justify-end gap-1.5">
                                            <Link href={`/rent-a-car-${city.slug}`} target="_blank" className="bg-transparent text-white/70 border border-white/20 px-3 py-1.5 rounded-full text-[12px] font-bold hover:border-white/45 hover:text-white transition-colors flex items-center gap-1">
                                                <ExternalLink className="w-3.5 h-3.5" /> View
                                            </Link>
                                            <button 
                                                onClick={() => {
                                                    setEditingCity(city);
                                                    setModalOpen(true);
                                                }}
                                                className="bg-transparent text-white/70 border border-white/20 px-3 py-1.5 rounded-full text-[12px] font-bold hover:border-white/45 hover:text-white transition-colors flex items-center gap-1"
                                            >
                                                <Pencil className="w-3.5 h-3.5" /> Edit
                                            </button>
                                            <button 
                                                onClick={() => handleDeleteCity(city.id)}
                                                className="bg-transparent text-red-500/70 border border-red-500/20 px-3 py-1.5 rounded-full text-[12px] font-bold hover:border-red-500 hover:text-red-500 transition-colors flex items-center gap-1"
                                            >
                                                <Trash2 className="w-3.5 h-3.5" />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                )}
            </div>
        </div>
    )
}
