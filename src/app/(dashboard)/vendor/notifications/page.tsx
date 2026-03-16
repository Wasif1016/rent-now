"use client";

import { useEffect, useState } from "react";
import { useAuth } from "@/contexts/auth-context";
import {
    Bell, CheckCircle2, Wallet,
    MessageSquare, Car, Star, Clock, Trash2
} from "lucide-react";
import { cn } from "@/lib/utils";

// ── Types ─────────────────────────────────────────────────────
interface Notification {
    id: string;
    type: "BOOKING" | "PAYOUT" | "VEHICLE" | "REVIEW";
    title: string;
    message: string;
    time: string;
    unread: boolean;
    icon: string;
}

// ── Components ────────────────────────────────────────────────

function NotificationCard({ notif, onRead }: { notif: Notification; onRead: (id: string) => void }) {
    const iconBg = {
        BOOKING: "bg-green-500/10",
        PAYOUT: "bg-blue-500/10",
        VEHICLE: "bg-lime-500/10",
        REVIEW: "bg-amber-500/10"
    }[notif.type];

    return (
        <div
            onClick={() => onRead(notif.id)}
            className={cn(
                "bg-[#17190e] border border-white/06 rounded-[18px] p-[16px_18px] flex gap-4 items-start cursor-pointer transition-all hover:border-white/12",
                notif.unread && "border-lime/20 bg-lime/[0.02] shadow-[inset_0_0_20px_rgba(200,255,0,0.01)]"
            )}
        >
            <div className={cn("w-[42px] h-[42px] rounded-full flex items-center justify-center text-[18px] shrink-0 mt-0.5", iconBg)}>
                {notif.icon}
            </div>
            <div className="flex-1">
                <div className="flex items-center justify-between gap-4">
                    <h4 className="text-[15px] font-bold text-white">{notif.title}</h4>
                    {notif.unread && <div className="w-1.5 h-1.5 rounded-full bg-lime shadow-[0_0_8px_var(--lime)]" />}
                </div>
                <p className="text-[13px] text-white/45 mt-1 leading-[1.5]">{notif.message}</p>
                <div className="text-[11px] text-white/20 mt-[10px] flex items-center gap-1.5">
                    <Clock className="h-3 w-3" />
                    {notif.time}
                </div>
            </div>
        </div>
    );
}

export default function VendorNotificationsPage() {
    const { session, loading: authLoading } = useAuth();
    const [loading, setLoading] = useState(true);
    const [notifications, setNotifications] = useState<Notification[]>([]);

    useEffect(() => {
        if (!authLoading && session) {
            // New vendors should see an empty state, existing vendors should see their data
            // For now, we fetch from the database or show empty if no notifications
            const fetchNotifications = async () => {
                try {
                    const res = await fetch("/api/vendor/notifications", {
                        headers: { Authorization: `Bearer ${session.access_token}` }
                    });
                    if (res.ok) {
                        const data = await res.json();
                        setNotifications(data.notifications || []);
                    }
                } catch (err) {
                    console.error(err);
                } finally {
                    setLoading(false);
                }
            };
            fetchNotifications();
        }
    }, [authLoading, session]);

    const markAllRead = () => {
        setNotifications(prev => prev.map(n => ({ ...n, unread: false })));
    };

    const markRead = (id: string) => {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, unread: false } : n));
    };

    const unreadCount = notifications.filter(n => n.unread).length;

    if (loading) return (
        <div className="space-y-4 animate-pulse p-8">
            {[...Array(5)].map((_, i) => <div key={i} className="h-24 bg-white/06 rounded-[18px]" />)}
        </div>
    );

    return (
        <div className="max-w-[760px] mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-2 duration-500">

            {/* Header */}
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-[28px] font-black tracking-tight text-white leading-tight">Notifications</h1>
                    <p className="text-[14px] text-white/45 mt-1 font-medium">
                        {unreadCount} unread messages
                    </p>
                </div>
                <button
                    onClick={markAllRead}
                    className="text-[13px] font-bold text-lime hover:underline transition-all"
                >
                    Mark all read
                </button>
            </div>

            {/* Notifications List */}
            <div className="space-y-3">
                {notifications.length === 0 ? (
                    <div className="bg-[#17190e] border border-white/06 rounded-[18px] p-20 text-center">
                        <Bell className="h-12 w-12 text-white/10 mx-auto mb-4" />
                        <h3 className="text-white text-base font-bold">No notifications yet</h3>
                        <p className="text-white/40 text-sm mt-1">We'll alert you here for new bookings and updates.</p>
                    </div>
                ) : (
                    notifications.map((n) => (
                        <NotificationCard key={n.id} notif={n} onRead={markRead} />
                    ))
                )}
            </div>

            <div className="pt-8 text-center">
                <button className="text-[13px] font-bold text-white/20 hover:text-white/40 transition-all flex items-center justify-center gap-2 mx-auto">
                    <Trash2 className="h-4 w-4" />
                    Clear all history
                </button>
            </div>
        </div>
    );
}
