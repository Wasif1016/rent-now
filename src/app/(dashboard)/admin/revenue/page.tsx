"use client";

import { useState, useEffect } from "react";
import { TrendingUp, Download, ArrowUpRight, ArrowDownRight, Loader2 } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/auth-context";
import { cn } from "@/lib/utils";

interface MonthlyData {
  month: string;
  gmv: number;
  commission: number;
}

interface TopAgency {
  name: string;
  totalAmount: number;
  commissionAmount: number;
}

interface RevenueStats {
  totalGmv: number;
  totalCommission: number;
  growth: string;
  monthlyData: MonthlyData[];
  topAgencies: TopAgency[];
}

export default function RevenuePage() {
    const { session } = useAuth();
    const [stats, setStats] = useState<RevenueStats | null>(null);
    const [loading, setLoading] = useState(true);
    const [period, setPeriod] = useState("year");

    const fetchStats = async () => {
        if (!session?.access_token) return;
        setLoading(true);
        try {
            const res = await fetch(`/api/admin/revenue?period=${period}`, {
                headers: {
                    Authorization: `Bearer ${session.access_token}`,
                },
            });
            if (res.ok) {
                const data = await res.json();
                setStats(data);
            }
        } catch (error) {
            console.error("Failed to fetch revenue stats", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchStats();
    }, [session, period]);

    const formatPrice = (val: number) => {
        if (val >= 1000000) return `${(val / 1000000).toFixed(2)}M`;
        if (val >= 1000) return `${(val / 1000).toFixed(0)}K`;
        return val.toString();
    };

    if (loading && !stats) {
        return (
            <div className="flex items-center justify-center min-h-[400px]">
                <Loader2 className="w-8 h-8 text-lime animate-spin" />
            </div>
        );
    }

    const maxGmv = Math.max(...(stats?.monthlyData.map(d => d.gmv) || [1]));

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-[22px]">
                <div>
                    <h1 className="font-sans text-[24px] font-black tracking-tight text-white leading-tight">Revenue Analytics</h1>
                    <p className="text-[14px] text-white/45 mt-1">Gross bookings vs Platform Commission (8%)</p>
                </div>
                <div className="flex items-center gap-2">
                    <select 
                        value={period}
                        onChange={(e) => setPeriod(e.target.value)}
                        className="bg-ink3 border border-white/10 text-white px-3 py-[7px] rounded-[10px] font-sans text-[13px] outline-none cursor-pointer"
                    >
                        <option value="year">This Year (2026)</option>
                        <option value="all">All Time</option>
                    </select>
                    <button className="bg-lime text-ink px-[18px] py-[9px] rounded-full text-[13px] font-bold hover:bg-[#d4ff1a] transition-all flex items-center gap-1.5 shadow-[0_4px_14px_rgba(200,255,0,0.15)]">
                        <Download className="h-4 w-4" /> Export Financials
                    </button>
                </div>
            </div>

            {/* Primary Stats */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 mb-[22px]">
                <div className="bg-ink3 border border-white/06 rounded-[24px] p-5 hover:border-white/10 transition-colors">
                    <div className="text-[10px] font-bold text-white/45 uppercase tracking-[0.1em] mb-2.5">Total Gross Value (GMV)</div>
                    <div className="font-sans text-[28px] font-black tracking-[-0.04em] leading-none text-white mb-1.5">
                        PKR {formatPrice(stats?.totalGmv || 0)}
                    </div>
                    <div className="text-[12px] text-white/45 flex items-center gap-1.5">
                        <span className={cn("flex items-center gap-0.5", Number(stats?.growth) >= 0 ? "text-green-500" : "text-red-500")}>
                            {Number(stats?.growth) >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                            {stats?.growth}%
                        </span> vs last year
                    </div>
                </div>

                <div className="bg-ink3 border border-lime/30 rounded-[24px] p-5 relative overflow-hidden group hover:border-lime/50 transition-colors">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-lime/10 blur-[40px] rounded-full -mr-10 -mt-10 transition-opacity group-hover:opacity-100 opacity-60 pointer-events-none" />
                    <div className="text-[10px] font-bold text-lime/70 uppercase tracking-[0.1em] mb-2.5 relative">Platform Revenue (8%)</div>
                    <div className="font-sans text-[28px] font-black tracking-[-0.04em] leading-none text-lime mb-1.5 relative">
                        PKR {formatPrice(stats?.totalCommission || 0)}
                    </div>
                    <div className="text-[12px] text-white/45 flex items-center gap-1.5 relative">
                        <span className={cn("flex items-center gap-0.5", Number(stats?.growth) >= 0 ? "text-green-500" : "text-red-500")}>
                            {Number(stats?.growth) >= 0 ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                            {stats?.growth}%
                        </span> vs last year
                    </div>
                </div>

                <div className="bg-ink3 border border-white/06 rounded-[24px] p-5 hover:border-white/10 transition-colors flex flex-col justify-between">
                    <div>
                        <div className="text-[10px] font-bold text-white/45 uppercase tracking-[0.1em] mb-2.5">Net Profit (Est)</div>
                        <div className="font-sans text-[28px] font-black tracking-[-0.04em] leading-none text-white mb-1.5">
                            PKR {formatPrice((stats?.totalCommission || 0) * 0.9)}
                        </div>
                    </div>
                    <div className="text-[11px] text-white/45">After SMS/Hosting costs</div>
                </div>

                <div className="bg-ink3 border border-white/06 rounded-[24px] p-5 hover:border-white/10 transition-colors">
                    <div className="text-[10px] font-bold text-white/45 uppercase tracking-[0.1em] mb-2.5">Total Bookings</div>
                    <div className="font-sans text-[28px] font-black tracking-[-0.04em] leading-none text-white mb-1.5">
                        {stats?.monthlyData.reduce((acc, curr) => acc + (curr.gmv > 0 ? 1 : 0), 0) || 0}
                    </div>
                    <div className="text-[12px] text-white/45 flex items-center gap-1.5">
                        Completed & Confirmed
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">

                {/* Main Chart */}
                <div className="lg:col-span-2 bg-ink3 border border-white/06 rounded-[24px] p-6 lg:p-8 flex flex-col">
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h2 className="font-sans text-[18px] font-extrabold tracking-tight">Monthly Revenue Growth</h2>
                            <p className="text-[13px] text-white/40 mt-1">Platform commission across all cities</p>
                        </div>
                        <div className="flex items-center gap-4 text-[12px] font-semibold text-white/40">
                            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-lime"></span> Platform Cut</div>
                            <div className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded-full bg-white/10"></span> Gross GMV</div>
                        </div>
                    </div>

                    <div className="flex-1 min-h-[240px] flex items-end justify-between gap-2 relative">
                        {/* Horizontal Grid lines */}
                        <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
                            <div className="w-full h-px bg-white/04" />
                            <div className="w-full h-px bg-white/04" />
                            <div className="w-full h-px bg-white/04" />
                            <div className="w-full h-px bg-white/04" />
                            <div className="w-full h-px bg-white/04" />
                        </div>

                        {/* Bars Data */}
                        {stats?.monthlyData.map((bar, i) => (
                            <div key={i} className="flex-1 flex flex-col items-center gap-2.5 group z-10">
                                <div className="w-full max-w-[40px] h-[200px] flex items-end justify-center relative">
                                    {/* Underlying GMV bar */}
                                    <div 
                                        className="absolute bottom-0 w-full bg-white/04 rounded-t-sm transition-all duration-300" 
                                        style={{ height: `${(bar.gmv / maxGmv) * 100}%` }} 
                                    />
                                    {/* Platform cut bar */}
                                    <div 
                                        className="absolute bottom-0 w-full bg-gradient-to-t from-lime/40 to-lime rounded-t-sm transition-all duration-300 shadow-[0_0_15px_rgba(200,255,0,0.1)] group-hover:brightness-125" 
                                        style={{ height: `${(bar.commission / maxGmv) * 100}%` }} 
                                    />

                                    {/* Tooltip */}
                                    <div className="absolute -top-12 bg-ink5 text-lime border border-white/10 text-[10px] font-bold px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-20 shadow-xl">
                                        GMV: PKR {formatPrice(bar.gmv)}<br/>
                                        Cut: PKR {formatPrice(bar.commission)}
                                    </div>
                                </div>
                                <span className="text-[11px] font-semibold text-white/30">{bar.month}</span>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Top Earners */}
                <div className="bg-ink3 border border-white/06 rounded-[24px] flex flex-col">
                    <div className="px-5 pt-6 pb-4 border-b border-white/06 flex items-center justify-between">
                        <h2 className="font-sans text-[16px] font-extrabold tracking-tight">Top Agencies</h2>
                        <Link href="/admin/vendors" className="text-[12px] font-bold text-lime hover:underline">View all</Link>
                    </div>
                    <div className="flex-1 p-5 overflow-y-auto space-y-4">
                        {stats?.topAgencies.map((a, i) => (
                            <div key={i} className="flex items-center justify-between group">
                                <div className="flex items-center gap-3">
                                    <div className="w-[30px] h-[30px] rounded-full bg-white/04 border border-white/06 flex items-center justify-center text-[11px] font-black text-white/40 group-hover:bg-lime group-hover:text-ink transition-colors">
                                        {i + 1}
                                    </div>
                                    <div>
                                        <div className="text-[13px] font-bold text-white group-hover:text-lime transition-colors">{a.name}</div>
                                        <div className="text-[11px] text-white/45 mt-0.5">Yielded PKR {formatPrice(a.commissionAmount)}</div>
                                    </div>
                                </div>
                                <div className="text-right">
                                    <div className="text-[13px] font-bold text-white">PKR {formatPrice(a.totalAmount)}</div>
                                    <div className="text-[11px] font-semibold text-green-500 mt-0.5 flex items-center justify-end gap-0.5"><TrendingUp className="w-3 h-3" /> Growth</div>
                                </div>
                            </div>
                        ))}
                        {stats?.topAgencies.length === 0 && (
                            <div className="text-center py-10">
                                <p className="text-white/20 text-[13px]">No bookings yet</p>
                            </div>
                        )}
                    </div>
                </div>

            </div>

        </div>
    )
}
