"use client";

import { useEffect, useState, useRef, useCallback } from "react";
import { Bell, BellRing, Check, Info, AlertTriangle, CalendarCheck, Car } from "lucide-react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import { useAuth } from "@/contexts/auth-context";

interface Notification {
  id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  vehicleId?: string;
  bookingId?: string;
}

interface NotificationBellProps {
  isAdmin?: boolean;
}

export function NotificationBell({ isAdmin = false }: NotificationBellProps) {
  const { session } = useAuth();
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const lastIdRef = useRef<string | null>(null);

  const fetchNotifications = useCallback(async (isInitial = false) => {
    if (!session?.access_token) return;

    try {
      const endpoint = isAdmin ? "/api/admin/notifications" : "/api/vendor/notifications";
      const res = await fetch(endpoint, {
        headers: { Authorization: `Bearer ${session.access_token}` },
      });

      if (res.ok) {
        const data = await res.json();
        const newNotifications = data.notifications || [];
        setNotifications(newNotifications);
        
        const newUnreadCount = newNotifications.filter((n: Notification) => !n.isRead).length;
        
        // Play sound if new notification arrives and it's not the initial load
        if (!isInitial && newUnreadCount > unreadCount && newNotifications[0]?.id !== lastIdRef.current) {
          playNotificationSound();
          lastIdRef.current = newNotifications[0]?.id;
        }
        
        setUnreadCount(newUnreadCount);
      }
    } catch (err) {
      console.error("Failed to fetch notifications", err);
    }
  }, [session, isAdmin, unreadCount]);

  useEffect(() => {
    fetchNotifications(true);
    // Poll every 30 seconds
    const interval = setInterval(() => fetchNotifications(), 30000);
    return () => clearInterval(interval);
  }, [fetchNotifications]);

  const playNotificationSound = () => {
    if (audioRef.current) {
      audioRef.current.currentTime = 0;
      audioRef.current.play().catch(e => console.log("Audio play blocked by browser"));
    }
  };

  const markAsRead = async (id: string) => {
    if (!session?.access_token) return;

    try {
      const endpoint = isAdmin 
        ? `/api/admin/notifications/${id}/read` 
        : `/api/vendor/notifications/${id}/read`;
        
      const res = await fetch(endpoint, {
        method: "PATCH",
        headers: { Authorization: `Bearer ${session.access_token}` },
      });

      if (res.ok) {
        setNotifications(prev => prev.map(n => n.id === id ? { ...n, isRead: true } : n));
        setUnreadCount(prev => Math.max(0, prev - 1));
      }
    } catch (err) {
      console.error("Failed to mark as read", err);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "BOOKING_REQUEST": return <CalendarCheck className="w-4 h-4 text-lime" />;
      case "VEHICLE_SUBMITTED": return <Car className="w-4 h-4 text-blue-400" />;
      case "VEHICLE_APPROVED": return <Check className="w-4 h-4 text-green-500" />;
      case "VEHICLE_REJECTED": return <AlertTriangle className="w-4 h-4 text-red-500" />;
      default: return <Info className="w-4 h-4 text-white/40" />;
    }
  };

  return (
    <div className="relative">
      <audio ref={audioRef} src="/sounds/notification.mp3" preload="auto" />
      
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className={cn(
          "w-10 h-10 rounded-full flex items-center justify-center transition-all relative",
          isOpen ? "bg-white/10 text-white" : "bg-white/04 text-white/45 hover:text-white hover:bg-white/06"
        )}
      >
        {unreadCount > 0 ? (
          <BellRing className="w-[18px] h-[18px] text-lime animate-pulse" />
        ) : (
          <Bell className="w-[18px] h-[18px]" />
        )}
        
        {unreadCount > 0 && (
          <span className="absolute top-2 right-2 w-4 h-4 bg-red-500 text-white text-[9px] font-black rounded-full flex items-center justify-center border-2 border-[#111209] shadow-lg">
            {unreadCount > 9 ? "9+" : unreadCount}
          </span>
        )}
      </button>

      {isOpen && (
        <>
          <div className="fixed inset-0 z-40" onClick={() => setIsOpen(false)} />
          <div className="absolute right-0 mt-3 w-[320px] bg-ink3 border border-white/10 rounded-[24px] shadow-2xl z-50 overflow-hidden animate-in fade-in slide-in-from-top-2 duration-200">
            <div className="px-5 py-4 border-b border-white/06 flex items-center justify-between bg-white/[0.02]">
              <h3 className="text-[14px] font-black tracking-tight text-white">Notifications</h3>
              {unreadCount > 0 && (
                <span className="text-[10px] font-bold bg-lime/10 text-lime px-2 py-0.5 rounded-full">
                  {unreadCount} New
                </span>
              )}
            </div>

            <div className="max-h-[380px] overflow-y-auto custom-scrollbar">
              {notifications.length > 0 ? (
                <div className="flex flex-col">
                  {notifications.map((n) => (
                    <div 
                      key={n.id}
                      onClick={() => markAsRead(n.id)}
                      className={cn(
                        "p-4 border-b border-white/04 last:border-0 hover:bg-white/03 transition-colors cursor-pointer flex gap-3 items-start",
                        !n.isRead && "bg-lime/[0.02]"
                      )}
                    >
                      <div className={cn(
                        "w-8 h-8 rounded-full flex items-center justify-center shrink-0",
                        !n.isRead ? "bg-lime/10" : "bg-white/05"
                      )}>
                        {getIcon(n.type)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between gap-2 mb-0.5">
                          <p className={cn(
                            "text-[13px] truncate",
                            !n.isRead ? "font-bold text-white" : "font-medium text-white/60"
                          )}>
                            {n.title}
                          </p>
                          {!n.isRead && <div className="w-1.5 h-1.5 rounded-full bg-lime shrink-0" />}
                        </div>
                        <p className="text-[11px] text-white/40 leading-relaxed line-clamp-2 mb-1">
                          {n.message}
                        </p>
                        <p className="text-[9px] text-white/20 font-bold uppercase tracking-wider">
                          {new Date(n.createdAt).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })} · {new Date(n.createdAt).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 px-6 text-center">
                  <div className="w-12 h-12 rounded-full bg-white/04 flex items-center justify-center mx-auto mb-3">
                    <Bell className="w-5 h-5 text-white/10" />
                  </div>
                  <p className="text-[13px] font-bold text-white/20">No notifications yet</p>
                  <p className="text-[11px] text-white/10 mt-1">We'll alert you when something happens</p>
                </div>
              )}
            </div>

            <div className="p-3 bg-white/[0.01] border-t border-white/06">
              <Link 
                href={isAdmin ? "/admin/notifications" : "/vendor/notifications"}
                onClick={() => setIsOpen(false)}
                className="block w-full py-2 text-center text-[11px] font-bold text-white/45 hover:text-white transition-colors"
              >
                View All Notifications
              </Link>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
