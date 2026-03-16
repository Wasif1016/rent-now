"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { cn } from "@/lib/utils";
import { useState } from "react";
import {
  LayoutDashboard, Zap, Building2, Car, ClipboardList,
  Wallet, Map as MapIcon, Search, Settings,
  LogOut, Menu, X, Crown, Bell
} from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { NotificationBell } from "@/components/notification-bell";

const NAV_GROUPS = [
  {
    label: "Overview",
    items: [
      { name: "Dashboard", href: "/admin", icon: LayoutDashboard },
      { name: "Live Activity", href: "/admin/activity", icon: Zap },
    ]
  },
  {
    label: "Approvals",
    items: [
      { name: "Agencies", href: "/admin/vendors", icon: Building2, badge: "4", badgeColor: "amber" },
      { name: "Vehicles", href: "/admin/vehicles", icon: Car, badge: "7", badgeColor: "red" },
      { name: "Bookings", href: "/admin/bookings", icon: ClipboardList },
    ]
  },
  {
    label: "Analytics",
    items: [
      { name: "Revenue", href: "/admin/revenue", icon: Wallet },
      { name: "Cities", href: "/admin/cities", icon: MapIcon },
    ]
  },
  {
    label: "Platform",
    items: [
      { name: "SEO & Meta", href: "/admin/seo", icon: Search, badge: "New", badgeColor: "lime" },
      { name: "Notifications", href: "/admin/notifications", icon: Bell },
      { name: "Settings", href: "/admin/settings", icon: Settings },
    ]
  }
];

export function AdminLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { signOut, user } = useAuth();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSignOut = async () => {
    await signOut();
    router.push("/auth/login?redirect=/admin");
    router.refresh();
  };

  const getPageTitle = () => {
    if (pathname === "/admin") return "Dashboard Overview";
    if (pathname === "/admin/activity") return "Live Activity Feed";
    if (pathname === "/admin/vendors") return "Agency Approvals";
    if (pathname === "/admin/vehicles") return "Vehicle Review Queue";
    if (pathname === "/admin/bookings") return "All Bookings";
    if (pathname === "/admin/revenue") return "Revenue Analytics";
    if (pathname === "/admin/cities") return "City Performance";
    if (pathname === "/admin/seo") return "SEO & Meta";
    if (pathname === "/admin/notifications") return "Notification Settings";
    if (pathname === "/admin/settings") return "Platform Settings";
    return "Admin Panel";
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-ink2 border-r border-white/06">
      <div className="pt-6 px-[22px] mb-6">
        <Link href="/admin" className="font-geist text-[20px] font-black tracking-tight text-white block">
          Rent<em className="text-lime not-italic">Now</em>PK
        </Link>
        <div className="mt-1 flex items-center gap-2">
          <span className="text-[10px] bg-red-400/10 text-red-500 border border-red-500/25 px-2 py-0.5 rounded-full font-bold tracking-[0.08em] uppercase">
            Super Admin
          </span>
        </div>
      </div>

      <div className="flex-1 px-3 space-y-1 overflow-y-auto custom-scrollbar">
        {NAV_GROUPS.map((group, i) => (
          <div key={group.label} className="mb-6">
            <div className="px-3 mb-2">
              <div className="text-[10px] font-bold uppercase tracking-[0.15em] text-white/20">
                {group.label}
              </div>
            </div>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href || (item.href !== "/admin" && pathname.startsWith(item.href));
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileOpen(false)}
                    className={cn(
                      "flex items-center gap-3 px-3 py-[10px] rounded-xl text-[13px] font-semibold transition-all group",
                      isActive
                        ? "bg-lime text-ink shadow-[0_4px_12px_rgba(200,255,0,0.2)]"
                        : "text-white/45 hover:text-white hover:bg-white/05"
                    )}
                  >
                    <Icon className={cn("h-[18px] w-[18px] shrink-0", isActive ? "text-ink" : "text-white/45 group-hover:text-white")} />
                    <span className="flex-1">{item.name}</span>

                    {item.badge && (
                      <span className={cn(
                        "text-[10px] font-bold px-2 py-[1px] rounded-full",
                        isActive ? "bg-ink/20 text-ink" : (
                          item.badgeColor === "red" ? "bg-red-500 text-white" :
                          item.badgeColor === "lime" ? "bg-lime text-ink" :
                          "bg-amber-500 text-ink"
                        )
                      )}>
                        {item.badge}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div className="p-4 mt-auto">
        <div className="bg-ink3 border border-white/06 rounded-2xl p-4 shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-red-400/10 border border-red-500/20 flex items-center justify-center shrink-0">
              <Crown className="h-5 w-5 text-red-500" />
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-bold text-white truncate">{user?.email?.split('@')[0] || "Admin"}</div>
              <div className="text-[11px] font-medium text-white/40">Super Admin</div>
            </div>
          </div>
          <button
            onClick={handleSignOut}
            className="w-full h-10 rounded-xl bg-white/05 text-white/60 hover:text-red-400 hover:bg-red-500/10 transition-all flex items-center justify-center gap-2 text-[12px] font-bold border border-white/05"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign out
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-ink flex font-geist text-white">
      {/* Desktop sidebar */}
      <aside className="hidden lg:block w-[240px] shrink-0 h-screen sticky top-0">
        <SidebarContent />
      </aside>

      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Topbar */}
        <header className="h-[64px] bg-ink/80 backdrop-blur-xl border-b border-white/06 sticky top-0 z-40 flex items-center justify-between px-4 lg:px-8">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setMobileOpen(true)} 
              className="lg:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/05 border border-white/10 text-white/60 hover:text-white"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-[16px] lg:text-[18px] font-black tracking-tight text-white truncate max-w-[200px] lg:max-w-none">
              {getPageTitle()}
            </h1>
          </div>

          <div className="flex items-center gap-2 lg:gap-3">
            <NotificationBell isAdmin />
            
            <button className="hidden sm:flex items-center gap-2 bg-white/05 border border-white/10 px-4 py-2 rounded-full text-[12px] font-bold hover:bg-white/10 transition-all text-white/70">
              <Search className="w-3.5 h-3.5" /> Search
            </button>

            <button className="hidden md:flex items-center gap-2 bg-lime text-ink px-[18px] py-[9px] rounded-full text-[13px] font-bold hover:bg-[#d4ff1a] transition-all shadow-lg shadow-lime/10">
              Export
            </button>

            <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-red-400/10 border border-red-500/20 flex items-center justify-center shrink-0 cursor-pointer hover:bg-red-400/20 transition-all">
              <Crown className="h-4 w-4 lg:h-5 lg:h-5 text-red-500" />
            </div>
          </div>
        </header>

        {/* Mobile sidebar drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden overflow-hidden">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setMobileOpen(false)} />
            <div className="absolute inset-y-0 left-0 w-[280px] bg-ink2 shadow-2xl animate-in slide-in-from-left duration-300">
              <SidebarContent />
              <button 
                onClick={() => setMobileOpen(false)}
                className="absolute top-4 right-[-48px] w-10 h-10 flex items-center justify-center rounded-full bg-white/10 text-white hover:bg-white/20 transition-all"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}

        {/* Main content */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <div className="max-w-[1400px] mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
