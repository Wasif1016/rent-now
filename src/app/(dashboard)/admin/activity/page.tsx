import { Zap, RefreshCcw } from "lucide-react";

export default function AdminActivityPage() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-[22px]">
                <div>
                    <h1 className="font-geist text-[24px] font-black tracking-tight text-white leading-tight">Live Activity Feed</h1>
                    <p className="text-[14px] text-white/45 mt-1">Real-time platform events — auto-refreshes every 30s</p>
                </div>
                <button className="bg-lime text-ink px-[18px] py-[9px] rounded-full text-[13px] font-bold hover:bg-[#d4ff1a] transition-all flex items-center gap-1.5 shadow-[0_4px_14px_rgba(200,255,0,0.15)]">
                    <RefreshCcw className="h-4 w-4" /> Refresh
                </button>
            </div>

            <div className="bg-ink3 border border-w06 rounded-[24px] p-5">
                <div className="flex flex-col">
                    <div className="flex gap-3 py-3 border-b border-w06 last:border-0 items-start hover:bg-white/03 transition-colors px-2 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center text-[14px] shrink-0 mt-1">📋</div>
                        <div className="flex-1">
                            <div className="text-[14px] font-semibold mb-0.5">New booking request — #RNP-2026-0345</div>
                            <div className="text-[13px] text-white/45">Ali Hassan booked Toyota Corolla GLi 2022 · DHA Premium Cars · Karachi · Mar 10–13</div>
                            <div className="text-[11px] text-white/20 mt-1">1 minute ago</div>
                        </div>
                        <span className="bg-amber-500/10 text-amber-500 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mt-1">Pending</span>
                    </div>

                    <div className="flex gap-3 py-3 border-b border-w06 last:border-0 items-start hover:bg-white/03 transition-colors px-2 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-amber-500/10 flex items-center justify-center text-[14px] shrink-0 mt-1">🏢</div>
                        <div className="flex-1">
                            <div className="text-[14px] font-semibold mb-0.5">Agency registered — Lahore Premium Cars</div>
                            <div className="text-[13px] text-white/45">Hamza Khan · Lahore, Punjab · 8 vehicles — awaiting approval</div>
                            <div className="text-[11px] text-white/20 mt-1">8 minutes ago</div>
                        </div>
                        <span className="bg-amber-500/10 text-amber-500 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mt-1">Pending</span>
                    </div>

                    <div className="flex gap-3 py-3 border-b border-w06 last:border-0 items-start hover:bg-white/03 transition-colors px-2 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-lime/10 flex items-center justify-center text-[14px] shrink-0 mt-1">🚗</div>
                        <div className="flex-1">
                            <div className="text-[14px] font-semibold mb-0.5">Vehicle submitted — Toyota Fortuner 2023</div>
                            <div className="text-[13px] text-white/45">Lahore Premium Cars · Lahore · SUV · PKR 12,000/day</div>
                            <div className="text-[11px] text-white/20 mt-1">22 minutes ago</div>
                        </div>
                        <span className="bg-red-500/10 text-red-500 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mt-1">Needs Review</span>
                    </div>

                    <div className="flex gap-3 py-3 border-b border-w06 last:border-0 items-start hover:bg-white/03 transition-colors px-2 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-green-500/10 flex items-center justify-center text-[14px] shrink-0 mt-1">✅</div>
                        <div className="flex-1">
                            <div className="text-[14px] font-semibold mb-0.5">Booking confirmed — #RNP-2026-0343</div>
                            <div className="text-[13px] text-white/45">Sara Ahmed · Toyota Fortuner 2021 · Lahore Kings Auto · Mar 12</div>
                            <div className="text-[11px] text-white/20 mt-1">41 minutes ago</div>
                        </div>
                        <span className="bg-green-500/10 text-green-500 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mt-1">Confirmed</span>
                    </div>

                    <div className="flex gap-3 py-3 border-b border-w06 last:border-0 items-start hover:bg-white/03 transition-colors px-2 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center text-[14px] shrink-0 mt-1">👤</div>
                        <div className="flex-1">
                            <div className="text-[14px] font-semibold mb-0.5">New customer registration</div>
                            <div className="text-[13px] text-white/45">Sara Ahmed · Karachi · via WhatsApp OTP</div>
                            <div className="text-[11px] text-white/20 mt-1">1 hour ago</div>
                        </div>
                    </div>

                    <div className="flex gap-3 py-3 border-b border-w06 last:border-0 items-start hover:bg-white/03 transition-colors px-2 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-purple-500/10 flex items-center justify-center text-[14px] shrink-0 mt-1">💰</div>
                        <div className="flex-1">
                            <div className="text-[14px] font-semibold mb-0.5">Payout processed — DHA Premium Cars</div>
                            <div className="text-[13px] text-white/45">PKR 84,180 transferred · March 2026 earnings</div>
                            <div className="text-[11px] text-white/20 mt-1">2 hours ago</div>
                        </div>
                        <span className="bg-green-500/10 text-green-500 px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mt-1">Completed</span>
                    </div>

                    <div className="flex gap-3 py-3 border-b border-w06 last:border-0 items-start hover:bg-white/03 transition-colors px-2 rounded-xl">
                        <div className="w-8 h-8 rounded-full bg-lime/10 flex items-center justify-center text-[14px] shrink-0 mt-1">🔍</div>
                        <div className="flex-1">
                            <div className="text-[14px] font-semibold mb-0.5">Search spike — "car rental Islamabad"</div>
                            <div className="text-[13px] text-white/45">48 searches in last hour · only 22 active vehicles — opportunity to recruit agencies</div>
                            <div className="text-[11px] text-white/20 mt-1">2 hours ago</div>
                        </div>
                        <span className="bg-lime/10 text-lime px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest mt-1">Insight</span>
                    </div>
                </div>
            </div>
        </div>
    );
}
