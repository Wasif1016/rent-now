"use client";

import { useState } from "react";
import {
    User, Mail, Phone, Lock,
    Bell, Shield, Trash2, CheckCircle2,
    MessageSquare, Smartphone
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function ProfilePage() {
    const [loading, setLoading] = useState(false);
    const [saved, setSaved] = useState(false);

    const handleSave = (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setTimeout(() => {
            setLoading(false);
            setSaved(true);
            setTimeout(() => setSaved(false), 3000);
        }, 1000);
    };

    return (
        <div className="max-w-[800px] space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Success Toast (Simulated) */}
            {saved && (
                <div className="fixed bottom-10 left-1/2 -translate-x-1/2 z-[1000] flex items-center gap-3 px-6 py-4 bg-success border border-success/30 rounded-2xl shadow-2xl animate-in fade-in slide-in-from-bottom-10">
                    <CheckCircle2 className="text-white" size={20} />
                    <span className="text-[14px] font-black text-white">Profile updated successfully!</span>
                </div>
            )}

            <section className="space-y-6">
                <div>
                    <h2 className="text-[24px] font-black tracking-tight mb-1 flex items-center gap-3">
                        <User className="text-lime" size={22} /> Personal Information
                    </h2>
                    <p className="text-white/45 text-[14px]">Update your basic details for future bookings.</p>
                </div>

                <form onSubmit={handleSave} className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                        <label className="text-[12px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">First Name</label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                            <input
                                type="text"
                                defaultValue="Muhammad"
                                className="w-full bg-ink3 border border-white/06 rounded-xl pl-12 pr-4 py-3.5 text-[14px] font-medium focus:border-lime outline-none transition-all"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[12px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Last Name</label>
                        <div className="relative">
                            <User className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                            <input
                                type="text"
                                defaultValue="Ahmed"
                                className="w-full bg-ink3 border border-white/06 rounded-xl pl-12 pr-4 py-3.5 text-[14px] font-medium focus:border-lime outline-none transition-all"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[12px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Email <span className="text-lime/40 font-normal ml-1">Verified</span></label>
                        <div className="relative">
                            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                            <input
                                type="email"
                                defaultValue="ahmed@example.com"
                                className="w-full bg-ink3 border border-white/06 rounded-xl pl-12 pr-4 py-3.5 text-[14px] font-medium focus:border-lime outline-none transition-all"
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <label className="text-[12px] font-bold text-white/30 uppercase tracking-[0.1em] ml-1">Phone Number</label>
                        <div className="relative">
                            <Phone className="absolute left-4 top-1/2 -translate-y-1/2 text-white/20" size={16} />
                            <input
                                type="tel"
                                defaultValue="+92 300 1234567"
                                className="w-full bg-ink3 border border-white/06 rounded-xl pl-12 pr-4 py-3.5 text-[14px] font-medium focus:border-lime outline-none transition-all"
                            />
                        </div>
                    </div>

                    <div className="md:col-span-2 pt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="bg-white text-ink font-black px-10 py-3.5 rounded-xl text-[14px] hover:bg-lime transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                        >
                            {loading ? <span className="w-4 h-4 border-2 border-ink border-t-transparent rounded-full animate-spin" /> : "Save Changes"}
                        </button>
                    </div>
                </form>
            </section>

            <div className="h-px bg-white/06" />

            {/* Notification Controls */}
            <section className="space-y-1">
                <div className="mb-8">
                    <h2 className="text-[24px] font-black tracking-tight mb-1 flex items-center gap-3">
                        <Bell className="text-lime" size={22} /> Notifications
                    </h2>
                    <p className="text-white/45 text-[14px]">Control how you receive updates about your rentals.</p>
                </div>

                <div className="space-y-4">
                    {[
                        { title: "WhatsApp Updates", desc: "Receive booking status and confirmations via WhatsApp", icon: <MessageSquare className="text-success" size={20} />, enabled: true },
                        { title: "Push Notifications", desc: "Get real-time alerts on your mobile device", icon: <Smartphone className="text-info" size={20} />, enabled: true },
                        { title: "Email Promotions", desc: "Weekly updates on best rental deals across Pakistan", icon: <Mail className="text-warning" size={20} />, enabled: false }
                    ].map((pref, i) => (
                        <div key={i} className="flex items-center justify-between p-6 bg-ink2 border border-white/06 rounded-2xl hover:border-white/10 transition-all">
                            <div className="flex items-center gap-5">
                                <div className="p-3 bg-white/03 border border-white/06 rounded-xl">
                                    {pref.icon}
                                </div>
                                <div>
                                    <div className="text-[15px] font-black">{pref.title}</div>
                                    <div className="text-[13px] text-white/30 font-medium">{pref.desc}</div>
                                </div>
                            </div>
                            <button className={cn(
                                "relative w-12 h-6 rounded-full transition-all duration-300",
                                pref.enabled ? "bg-lime" : "bg-white/10"
                            )}>
                                <div className={cn(
                                    "absolute top-1 w-4 h-4 rounded-full bg-ink transition-all duration-300",
                                    pref.enabled ? "left-7" : "left-1"
                                )} />
                            </button>
                        </div>
                    ))}
                </div>
            </section>

            <div className="h-px bg-white/06" />

            {/* Security */}
            <section className="space-y-6">
                <div>
                    <h2 className="text-[24px] font-black tracking-tight mb-1 flex items-center gap-3">
                        <Shield className="text-lime" size={22} /> Security
                    </h2>
                    <p className="text-white/45 text-[14px]">Manage your account protection and password.</p>
                </div>

                <div className="p-8 bg-ink2 border border-white/06 rounded-2xl space-y-8">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-white/03 border border-white/06 rounded-xl text-white/30">
                                <Lock size={20} />
                            </div>
                            <div>
                                <div className="text-[15px] font-black">Account Password</div>
                                <div className="text-[13px] text-white/30 font-medium underline underline-offset-4 decoration-white/06">Last changed 4 months ago</div>
                            </div>
                        </div>
                        <button className="px-6 py-2.5 rounded-xl bg-white/06 border border-white/10 text-[13px] font-bold text-white hover:bg-white/10 transition-all">
                            Change Password
                        </button>
                    </div>

                    <div className="h-px bg-white/06" />

                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                        <div className="flex items-center gap-4">
                            <div className="p-3 bg-red-400/05 border border-red-400/10 rounded-xl text-red-100">
                                <Trash2 size={20} />
                            </div>
                            <div>
                                <div className="text-[15px] font-black text-red-400">Delete Account</div>
                                <div className="text-[13px] text-red-400/30 font-medium">Permanently remove all your data and booking history</div>
                            </div>
                        </div>
                        <button className="px-6 py-2.5 rounded-xl bg-red-400/10 border border-red-400/20 text-[13px] font-bold text-red-400 hover:bg-red-400/20 transition-all">
                            Delete
                        </button>
                    </div>
                </div>
            </section>
        </div>
    );
}
