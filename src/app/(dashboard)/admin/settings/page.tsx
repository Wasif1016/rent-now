"use client";

import { Save, Key, Percent, ShieldCheck, Plus } from "lucide-react";

export default function PlatformSettingsPage() {
    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-[22px]">
                <div>
                    <h1 className="font-geist text-[24px] font-black tracking-tight text-white leading-tight">Platform Configurations</h1>
                    <p className="text-[14px] text-white/45 mt-1">Core business rules, API keys, and admin access</p>
                </div>
                <button className="bg-lime text-ink px-[18px] py-[9px] rounded-full text-[13px] font-bold hover:bg-[#d4ff1a] transition-all flex items-center gap-1.5 shadow-[0_4px_14px_rgba(200,255,0,0.15)]">
                    <Save className="h-4 w-4" /> Save Global Settings
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* Main Settings Column */}
                <div className="lg:col-span-2 space-y-6">

                    {/* Financial Rules */}
                    <div className="bg-ink3 border border-w06 rounded-[24px] overflow-hidden">
                        <div className="p-5 md:p-6 border-b border-w06 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-green-500/10 flex items-center justify-center text-green-500"><Percent className="w-5 h-5" /></div>
                            <div>
                                <h2 className="font-geist text-[16px] font-extrabold tracking-tight">Business Rules</h2>
                                <p className="text-[12px] text-white/45 mt-0.5">Global commission overrides</p>
                            </div>
                        </div>
                        <div className="p-5 md:p-6 space-y-5">
                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                                <div>
                                    <label className="text-[11px] font-bold text-white/45 uppercase tracking-[0.08em] block mb-2">Default Platform Commission</label>
                                    <div className="relative">
                                        <input type="number" defaultValue="8" className="w-full bg-ink4 border border-white/10 text-white px-4 py-3 rounded-xl font-geist text-[14px] font-bold outline-none hover:border-white/20 focus:border-lime transition-colors pr-10" />
                                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 font-bold">%</span>
                                    </div>
                                </div>
                                <div>
                                    <label className="text-[11px] font-bold text-white/45 uppercase tracking-[0.08em] block mb-2">Booking Expiry Timeout</label>
                                    <div className="relative">
                                        <input type="number" defaultValue="24" className="w-full bg-ink4 border border-white/10 text-white px-4 py-3 rounded-xl font-geist text-[14px] font-bold outline-none hover:border-white/20 focus:border-lime transition-colors pr-12" />
                                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 font-bold text-[12px]">hrs</span>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <label className="flex items-center gap-3 p-4 bg-ink4 border border-white/06 rounded-xl cursor-pointer hover:border-white/20 transition-all">
                                    <div className={`w-10 h-5 rounded-full transition-colors relative bg-lime`}>
                                        <div className={`w-4 h-4 rounded-full bg-white absolute top-0.5 transition-all shadow-md left-[22px]`} />
                                    </div>
                                    <div>
                                        <p className="text-[13px] font-bold text-white">Require Security Deposit via Stripe</p>
                                        <p className="text-[11px] text-white/45 mt-0.5">Customers must pre-authorize 20% on card.</p>
                                    </div>
                                </label>
                            </div>
                        </div>
                    </div>

                    {/* API Keys */}
                    <div className="bg-ink3 border border-w06 rounded-[24px] overflow-hidden">
                        <div className="p-5 md:p-6 border-b border-w06 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-xl bg-blue-500/10 flex items-center justify-center text-blue-500"><Key className="w-5 h-5" /></div>
                            <div>
                                <h2 className="font-geist text-[16px] font-extrabold tracking-tight">API Providers</h2>
                                <p className="text-[12px] text-white/45 mt-0.5">Credentials for external services</p>
                            </div>
                        </div>
                        <div className="p-5 md:p-6 space-y-4">
                            <div>
                                <label className="text-[11px] font-bold text-white/45 uppercase tracking-[0.08em] block mb-2">360Dialog (WhatsApp) API Key</label>
                                <input type="password" defaultValue="wnr_sk_live_1234567890abcdef" className="w-full bg-ink4 border border-white/10 text-white/70 font-mono px-4 py-3 rounded-xl text-[13px] outline-none hover:border-white/20 focus:border-lime transition-colors" />
                                <p className="text-[11px] text-white/30 mt-1.5 flex justify-between">
                                    <span>Status: <span className="text-green-500">Connected</span></span>
                                    <span>Balance: PKR 14,200</span>
                                </p>
                            </div>
                            <div className="pt-2">
                                <label className="text-[11px] font-bold text-white/45 uppercase tracking-[0.08em] block mb-2">Stripe Secret Key</label>
                                <input type="password" defaultValue="sk_live_abc123" className="w-full bg-ink4 border border-white/10 text-white/70 font-mono px-4 py-3 rounded-xl text-[13px] outline-none hover:border-white/20 focus:border-lime transition-colors" />
                            </div>
                        </div>
                    </div>

                </div>

                {/* Admins Sidebar */}
                <div className="bg-ink3 border border-w06 rounded-[24px] overflow-hidden h-fit">
                    <div className="p-5 border-b border-w06 flex items-center justify-between">
                        <div className="flex items-center gap-2">
                            <ShieldCheck className="w-4 h-4 text-purple-400" />
                            <h2 className="font-geist text-[15px] font-extrabold tracking-tight">Admin Accounts</h2>
                        </div>
                        <button className="text-lime p-1 hover:bg-lime/10 rounded-lg transition-colors"><Plus className="w-4 h-4" /></button>
                    </div>
                    <div className="p-2">
                        {[
                            { name: 'Wasif Zaman', role: 'Super Admin', email: 'wasif@rentnow.pk', me: true },
                            { name: 'Ali Hasan', role: 'Operations', email: 'ali@rentnow.pk', me: false },
                            { name: 'Sara Khan', role: 'Customer Support', email: 'sara@rentnow.pk', me: false }
                        ].map((admin, i) => (
                            <div key={i} className="flex flex-col p-3 hover:bg-white/03 rounded-2xl transition-colors gap-2 border-b border-w06 last:border-0">
                                <div className="flex items-center justify-between">
                                    <div className="font-bold text-[13px] text-white flex items-center gap-2">
                                        {admin.name} {admin.me && <span className="bg-lime/20 text-lime px-1.5 py-0.5 rounded text-[9px] uppercase tracking-widest">You</span>}
                                    </div>
                                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${admin.role === 'Super Admin' ? 'bg-red-500/10 text-red-500' : 'bg-white/10 text-white/45'}`}>
                                        {admin.role}
                                    </span>
                                </div>
                                <div className="text-[11px] text-white/40 font-medium">{admin.email}</div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    )
}
