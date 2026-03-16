"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import {
    Download, Wallet, TrendingUp, Calendar,
    ArrowUpRight, RefreshCw, FileText, CheckCircle2
} from "lucide-react";
import { cn } from "@/lib/utils";

// ── Types ─────────────────────────────────────────────────────
interface Transaction {
    id: string;
    refNumber: string;
    vehicle: string;
    customer: string;
    dates: string;
    grossAmount: number;
    feeAmount: number;
    netAmount: number;
    status: "PAID" | "PENDING";
}

// ── Components ────────────────────────────────────────────────

function StatCard({ label, value, sub, icon: Icon, isLime = false }: {
    label: string; value: string; sub: string; icon: any; isLime?: boolean;
}) {
    return (
        <div className="bg-[#17190e] border border-white/06 rounded-[18px] p-5">
            <div className="text-[11px] font-bold text-white/45 uppercase tracking-[0.1em] mb-[10px] flex items-center gap-[7px]">
                <Icon className="h-3.5 w-3.5" />
                {label}
            </div>
            <div className={cn(
                "text-[32px] font-black tracking-[-0.04em] leading-none",
                isLime ? "text-lime" : "text-white"
            )}>
                {value}
            </div>
            <div className="text-[12px] text-white/45 mt-[6px]">{sub}</div>
        </div>
    );
}

export default function VendorEarningsPage() {
    const { session, loading: authLoading } = useAuth();
    const [loading, setLoading] = useState(true);
    const [data, setData] = useState<{
        transactions: Transaction[];
        stats: {
            gross: number;
            fee: number;
            net: number;
            paidCount: number;
        }
    } | null>(null);

    useEffect(() => {
        if (!authLoading && session) {
            const fetchEarnings = async () => {
                try {
                    const headers = { Authorization: `Bearer ${session.access_token}` };
                    const res = await fetch("/api/vendor/earnings", { headers });
                    if (res.ok) {
                        const d = await res.json();
                        setData(d);
                    }
                } catch (err) {
                    console.error(err);
                } finally {
                    setLoading(false);
                }
            };
            fetchEarnings();
        }
    }, [authLoading, session]);

    const handleDownloadInvoice = (txId: string) => {
        // Logic to generate and download invoice
        alert(`Generating invoice for transaction ${txId}...`);
    };

    if (loading) return (
        <div className="space-y-8 animate-pulse p-8">
            <div className="h-20 bg-white/06 rounded-[18px]" />
            <div className="grid grid-cols-4 gap-4">
                {[...Array(4)].map((_, i) => <div key={i} className="h-32 bg-white/06 rounded-[18px]" />)}
            </div>
            <div className="h-96 bg-white/06 rounded-[18px]" />
        </div>
    );

    return (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">

            {/* Page Header */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div>
                    <h1 className="text-[28px] font-black tracking-tight text-white leading-tight">Earnings</h1>
                    <p className="text-[14px] text-white/45 mt-1 font-medium">
                        Your revenue breakdown after platform fee.
                    </p>
                </div>
                <div className="flex items-center gap-3">
                    <select className="bg-[#1e2012] border border-white/10 rounded-xl px-4 py-2 text-[13px] text-white focus:border-lime/40 outline-none">
                        <option>March 2026</option>
                        <option>February 2026</option>
                        <option>January 2026</option>
                    </select>
                    <button className="px-5 py-2.5 rounded-full border border-white/10 text-[13px] font-bold text-white/70 hover:border-white/20 transition-all flex items-center gap-2">
                        <FileText className="h-4 w-4" />
                        Invoice
                    </button>
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <StatCard
                    label="Gross Revenue"
                    value={`PKR ${data?.stats.gross.toLocaleString()}`}
                    sub="Before platform fee"
                    icon={TrendingUp}
                    isLime
                />
                <StatCard
                    label="Platform Fee (8%)"
                    value={`PKR ${data?.stats.fee.toLocaleString()}`}
                    sub="Deducted by RentNowPK"
                    icon={TrendingUp}
                />
                <StatCard
                    label="Net Earnings"
                    value={`PKR ${data?.stats.net.toLocaleString()}`}
                    sub="Your take-home"
                    icon={Wallet}
                    isLime
                />
                <StatCard
                    label="Paid Bookings"
                    value={data?.stats.paidCount.toString() || "0"}
                    sub="This month"
                    icon={Calendar}
                />
            </div>

            {/* Transaction History */}
            <div className="bg-[#17190e] border border-white/06 rounded-[18px] overflow-hidden">
                <div className="p-5 border-b border-white/06">
                    <h3 className="text-[16px] font-extrabold tracking-tight">Transaction History</h3>
                </div>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr className="border-b border-white/06">
                                <th className="p-4 text-[11px] font-bold text-white/20 uppercase tracking-widest">Booking ID</th>
                                <th className="p-4 text-[11px] font-bold text-white/20 uppercase tracking-widest">Vehicle</th>
                                <th className="p-4 text-[11px] font-bold text-white/20 uppercase tracking-widest">Customer</th>
                                <th className="p-4 text-[11px] font-bold text-white/20 uppercase tracking-widest">Dates</th>
                                <th className="p-4 text-[11px] font-bold text-white/20 uppercase tracking-widest text-right">Gross</th>
                                <th className="p-4 text-[11px] font-bold text-white/20 uppercase tracking-widest text-right">Fee (8%)</th>
                                <th className="p-4 text-[11px] font-bold text-white/20 uppercase tracking-widest text-right">Net</th>
                                <th className="p-4 text-[11px] font-bold text-white/20 uppercase tracking-widest text-center">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data?.transactions.map((tx) => (
                                <tr key={tx.id} className="border-b border-white/04 hover:bg-white/[0.02] transition-colors last:border-0">
                                    <td className="p-4 text-[13px] font-bold text-white">#{tx.refNumber}</td>
                                    <td className="p-4 text-[13px] text-white/80">{tx.vehicle}</td>
                                    <td className="p-4 text-[13px] text-white/80">{tx.customer}</td>
                                    <td className="p-4 text-[13px] text-white/80">{tx.dates}</td>
                                    <td className="p-4 text-[13px] text-white/80 text-right">PKR {tx.grossAmount.toLocaleString()}</td>
                                    <td className="p-4 text-[13px] text-white/30 text-right">PKR {tx.feeAmount.toLocaleString()}</td>
                                    <td className="p-4 text-[13px] font-bold text-lime text-right">PKR {tx.netAmount.toLocaleString()}</td>
                                    <td className="p-4 text-center">
                                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-green-500/10 text-green-500 text-[11px] font-bold uppercase tracking-wider">
                                            <div className="w-1 h-1 rounded-full bg-green-500" />
                                            Paid
                                        </span>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
}
