"use client";

import { Save, BellDot, Mail, MessageCircle } from "lucide-react";
import { useState } from "react";

export default function NotificationsAdminPage() {
    const [saving, setSaving] = useState(false);

    // Mock initial state for UI
    const [config, setConfig] = useState({
        booking_request: { email: true, whatsapp: true, admin: true },
        booking_confirm: { email: true, whatsapp: true, admin: false },
        booking_cancel: { email: true, whatsapp: true, admin: true },
        agency_signup: { email: true, whatsapp: false, admin: true },
        vehicle_added: { email: false, whatsapp: false, admin: true },
        payout_done: { email: true, whatsapp: true, admin: false },
    });

    const toggle = (event: keyof typeof config, channel: 'email' | 'whatsapp' | 'admin') => {
        setConfig(prev => ({
            ...prev,
            [event]: {
                ...prev[event],
                [channel]: !prev[event][channel]
            }
        }));
    };

    const handleSave = () => {
        setSaving(true);
        setTimeout(() => setSaving(false), 800);
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 max-w-5xl">

            {/* Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-[22px]">
                <div>
                    <h1 className="font-geist text-[24px] font-black tracking-tight text-white leading-tight">Global Notifications</h1>
                    <p className="text-[14px] text-white/45 mt-1">Configure event alert routing across the platform</p>
                </div>
                <button
                    onClick={handleSave}
                    className="bg-lime text-ink px-[18px] py-[9px] rounded-full text-[13px] font-bold hover:bg-[#d4ff1a] transition-all flex items-center gap-1.5 shadow-[0_4px_14px_rgba(200,255,0,0.15)] disabled:opacity-50"
                    disabled={saving}
                >
                    {saving ? <span className="animate-spin w-4 h-4 rounded-full border-2 border-ink border-t-transparent" /> : <Save className="h-4 w-4" />}
                    {saving ? 'Saving...' : 'Save Routing Rules'}
                </button>
            </div>

            <div className="bg-ink3 border border-w06 rounded-[24px] overflow-hidden">

                {/* Table Header */}
                <div className="grid grid-cols-12 gap-4 p-5 border-b border-w06 bg-ink4">
                    <div className="col-span-5 text-[11px] font-bold uppercase tracking-[0.1em] text-white/20">System Event</div>
                    <div className="col-span-2 text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 text-center flex justify-center items-center gap-1.5"><Mail className="w-3.5 h-3.5" /> User Email</div>
                    <div className="col-span-2 text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 text-center flex justify-center items-center gap-1.5"><MessageCircle className="w-3.5 h-3.5" /> WhatsApp API</div>
                    <div className="col-span-3 text-[11px] font-bold uppercase tracking-[0.1em] text-white/20 text-right pr-4 flex justify-end items-center gap-1.5"><BellDot className="w-3.5 h-3.5" /> Admin Alerts</div>
                </div>

                {/* Rows */}
                {[
                    { id: 'booking_request', label: 'New Booking Request', desc: 'When a customer requests a vehicle' },
                    { id: 'booking_confirm', label: 'Booking Confirmation', desc: 'When an agency accepts a booking' },
                    { id: 'booking_cancel', label: 'Booking Cancellation', desc: 'When either party cancels' },
                    { id: 'agency_signup', label: 'Agency Registration', desc: 'New vendor onboarding submission' },
                    { id: 'vehicle_added', label: 'Vehicle Submitted', desc: 'Vendor adds a new vehicle' },
                    { id: 'payout_done', label: 'Payout Processed', desc: 'Monthly earnings sent to agency' },
                ].map((event, i) => {
                    const state = config[event.id as keyof typeof config];
                    return (
                        <div key={event.id} className="grid grid-cols-12 gap-4 p-5 border-b border-w06 items-center last:border-0 hover:bg-white/03 transition-colors">
                            <div className="col-span-5">
                                <div className="font-bold text-[14px] text-white">{event.label}</div>
                                <div className="text-[12px] text-white/45 mt-0.5">{event.desc}</div>
                            </div>

                            {/* Email Toggle */}
                            <div className="col-span-2 flex justify-center">
                                <button
                                    onClick={() => toggle(event.id as any, 'email')}
                                    className={`w-12 h-6 rounded-full transition-colors relative flex items-center ${state.email ? 'bg-lime' : 'bg-white/10'}`}
                                >
                                    <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all shadow-md ${state.email ? 'left-[22px]' : 'left-[2px] opacity-40'}`} />
                                </button>
                            </div>

                            {/* WhatsApp Toggle */}
                            <div className="col-span-2 flex justify-center">
                                <button
                                    onClick={() => toggle(event.id as any, 'whatsapp')}
                                    className={`w-12 h-6 rounded-full transition-colors relative flex items-center ${state.whatsapp ? 'bg-[#25D366]' : 'bg-white/10'}`}
                                >
                                    <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all shadow-md ${state.whatsapp ? 'left-[22px]' : 'left-[2px] opacity-40'}`} />
                                </button>
                            </div>

                            {/* Admin Alert Toggle */}
                            <div className="col-span-3 flex justify-end pr-4">
                                <button
                                    onClick={() => toggle(event.id as any, 'admin')}
                                    className={`w-12 h-6 rounded-full transition-colors relative flex items-center ${state.admin ? 'bg-amber-500' : 'bg-white/10'}`}
                                >
                                    <div className={`w-5 h-5 rounded-full bg-white absolute top-0.5 transition-all shadow-md ${state.admin ? 'left-[22px]' : 'left-[2px] opacity-40'}`} />
                                </button>
                            </div>
                        </div>
                    );
                })}

            </div>

            <div className="bg-blue-500/10 border border-blue-500/20 rounded-[24px] p-5">
                <h3 className="text-[14px] font-bold text-blue-400 mb-1.5 flex items-center gap-2">
                    <MessageCircle className="w-4 h-4" /> Usage Information
                </h3>
                <p className="text-[13px] text-white/60 leading-relaxed max-w-3xl">
                    WhatsApp notifications generate a small per-message cost via the 360Dialog API (approx. PKR 12/msg). Ensure your API account balance is topped up via the Platform Settings page. Email routing via AWS SES is complimentary.
                </p>
            </div>

        </div>
    )
}
