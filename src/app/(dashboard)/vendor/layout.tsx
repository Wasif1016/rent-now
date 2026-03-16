"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import {
  LayoutDashboard,
  CalendarCheck,
  Car,
  Map,
  Settings,
  LogOut,
  Menu,
  Bell,
  Wallet,
  MessageSquare,
} from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { cn } from "@/lib/utils";
import { VendorProtectedRoute } from "@/components/vendor/vendor-protected-route";
import { NotificationBell } from "@/components/notification-bell";

const NAV_MAIN = [
  { href: "/vendor", label: "Overview", icon: LayoutDashboard },
  { href: "/vendor/bookings", label: "Bookings", icon: CalendarCheck, badge: 2 },
  { href: "/vendor/messages", label: "Messages", icon: MessageSquare },
  { href: "/vendor/vehicles", label: "Vehicles", icon: Car },
  { href: "/vendor/vehicles/calendar", label: "Availability", icon: Map },
];

const NAV_ACCOUNT = [
  { href: "/vendor/earnings", label: "Earnings", icon: Wallet },
  { href: "/vendor/notifications", label: "Notifications", icon: Bell, badge: 5 },
  { href: "/vendor/settings", label: "Settings", icon: Settings },
];

export default function VendorLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut, session } = useAuth();

  const [vendorLogo, setVendorLogo] = useState<string | null>(null);
  const [vendorName, setVendorName] = useState<string | null>(null);
  const [vendorCity, setVendorCity] = useState<string | null>("Lahore, PK");
  const [mobileOpen, setMobileOpen] = useState(false);

  // Fetch vendor profile
  useEffect(() => {
    const load = async () => {
      if (!user || !session) return;
      try {
        const res = await fetch("/api/vendor/profile", {
          headers: session.access_token
            ? { Authorization: `Bearer ${session.access_token}` } as HeadersInit
            : {} as HeadersInit,
        });
        if (res.ok) {
          const d = await res.json();
          if (d.logo) setVendorLogo(d.logo);
          if (d.name) setVendorName(d.name);
          if (d.city?.name) setVendorCity(`${d.city.name}, PK`);
        }
      } catch { /* silent */ }
    };
    if (user) load();
  }, [user, session]);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  const handleLogout = async () => {
    await signOut();
    router.push("/");
    router.refresh();
  };

  const getUserDisplay = () => {
    if (!user?.email) return "Agency";
    if (user.email.includes("@rentnow.local") && user.email.startsWith("phone-")) {
      const m = user.email.match(/^phone-(\d+)@rentnow\.local$/);
      if (m?.[1]) return "0" + m[1].slice(2);
    }
    return user.email.split("@")[0];
  };

  const initials = (vendorName ?? getUserDisplay()).charAt(0).toUpperCase();

  const getPageTitle = () => {
    if (pathname === "/vendor") return "Dashboard Overview";
    if (pathname === "/vendor/bookings") return "Reservations";
    if (pathname === "/vendor/vehicles") return "Fleet Management";
    if (pathname === "/vendor/vehicles/calendar") return "Availability Calendar";
    if (pathname === "/vendor/earnings") return "Financial Analytics";
    if (pathname === "/vendor/notifications") return "Notification Center";
    if (pathname === "/vendor/settings") return "Agency Settings";
    return "Vendor Portal";
  };

  const NavItem = ({ href, label, icon: Icon, badge }: any) => {
    const active = pathname === href || (href !== "/vendor" && pathname.startsWith(href));
    return (
      <Link href={href}
        className={cn(
          "flex items-center gap-[11px] px-[10px] py-[10px] rounded-[10px] text-[13px] font-medium transition-all relative",
          active
            ? "bg-lime/10 text-lime"
            : "text-white/45 hover:text-white hover:bg-white/06"
        )}
      >
        {active && (
          <div className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 bg-lime rounded-r-[3px]" />
        )}
        <Icon className={cn("h-4 w-4", active ? "text-lime" : "text-white/30")} />
        {label}
        {badge && (
          <span className={cn(
            "ml-auto text-[10px] font-bold px-[7px] py-[2px] rounded-full",
            label === "Notifications" ? "bg-red-500 text-white" : "bg-lime text-ink"
          )}>
            {badge}
          </span>
        )}
      </Link>
    );
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Sidebar Header */}
      <div className="p-5 pb-0">
        <Link href="/" className="font-black text-[18px] tracking-tighter text-white">
          Rent<em className="text-lime not-italic">Now</em>PK
        </Link>
        <div className="text-[10px] font-bold text-white/20 uppercase tracking-[0.1em] mt-0.5 pb-5 border-b border-white/06">
          Agency Dashboard
        </div>
      </div>

      {/* Main Nav */}
      <div className="px-3 py-4 flex flex-col gap-1">
        <div className="text-[10px] font-bold text-white/20 uppercase tracking-[0.12em] px-2 mb-1.5">MAIN</div>
        {NAV_MAIN.map(item => <NavItem key={item.href} {...item} />)}
      </div>

      <div className="h-px bg-white/06 mx-4 my-2" />

      {/* Account Nav */}
      <div className="px-3 py-2 flex flex-col gap-1">
        <div className="text-[10px] font-bold text-white/20 uppercase tracking-[0.12em] px-2 mb-1.5">ACCOUNT</div>
        {NAV_ACCOUNT.map(item => <NavItem key={item.href} {...item} />)}
      </div>

      {/* Sidebar Bottom */}
      <div className="mt-auto p-3">
        <div className="bg-[#17190e] border border-white/06 rounded-[18px] p-[14px]">
          <div className="w-9 h-9 rounded-full bg-lime/10 border-[1.5px] border-lime/30 flex items-center justify-center text-lime font-bold text-base mb-2.5 overflow-hidden relative">
            {vendorLogo ? (
              <Image src={vendorLogo} alt="Logo" fill className="object-cover" />
            ) : initials}
          </div>
          <div className="text-[13px] font-bold text-white mb-0.5 truncate">{vendorName ?? "Your Agency"}</div>
          <div className="text-[11px] text-white/45 truncate">{vendorCity ?? "Lahore, PK"}</div>
          <div className="flex items-center gap-1.5 text-[11px] font-semibold text-green-500 mt-1.5">
            <div className="w-1.5 h-1.5 rounded-full bg-green-500" />
            Active Agency
          </div>
        </div>

        <button onClick={handleLogout} className="w-full flex items-center gap-2 px-[10px] py-[9px] text-[13px] text-white/20 hover:text-red-400 hover:bg-red-500/10 rounded-[10px] mt-2.5 transition-all group">
          <LogOut className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
          Sign Out
        </button>
      </div>
    </div>
  );

  return (
    <VendorProtectedRoute>
      <div className="flex min-h-screen bg-[#0b0c08] text-white font-sans selection:bg-lime selection:text-ink">

        {/* Desktop Sidebar */}
        <aside className="fixed inset-y-0 left-0 w-[240px] bg-[#111209] border-r border-white/06 z-50 hidden md:block">
          <SidebarContent />
        </aside>

        {/* Topbar */}
        <header className="fixed top-0 left-0 md:left-[240px] right-0 h-[60px] bg-[#0b0c08]/92 backdrop-blur-[20px] border-b border-white/06 flex items-center justify-between px-8 z-40">
          <div className="flex items-center gap-4">
            <button onClick={() => setMobileOpen(true)} className="md:hidden w-10 h-10 flex items-center justify-center rounded-xl bg-white/04 border border-white/08 text-white/60 hover:text-white transition-all">
              <Menu className="h-4 w-4" />
            </button>
            <h1 className="text-[17px] font-extrabold tracking-tight text-white">{getPageTitle()}</h1>
          </div>

          <div className="flex items-center gap-3">
            <NotificationBell />
            
            <Link 
              href="/list-a-car" 
              className="hidden sm:flex items-center gap-2 bg-lime text-ink px-[18px] py-[9px] rounded-full text-[13px] font-bold hover:bg-[#d4ff1a] transition-all shadow-lg shadow-lime/10"
            >
              List a Car
            </Link>

            <Link 
              href="/customer/bookings"
              className="hidden md:flex items-center gap-2 bg-white/05 border border-white/10 px-4 py-2 rounded-full text-[12px] font-bold hover:bg-white/10 transition-all text-white/70"
            >
              Switch to Customer
            </Link>

            <div className="w-9 h-9 rounded-full bg-lime/10 border-[1.5px] border-lime/30 flex items-center justify-center text-lime font-bold text-[15px] cursor-pointer relative overflow-hidden active:scale-95 transition-transform">
              {vendorLogo ? (
                <Image src={vendorLogo} alt="Avatar" fill className="object-cover" />
              ) : initials}
            </div>
          </div>
        </header>

        {/* Mobile Sidebar Overlay */}
        {mobileOpen && (
          <div className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[60] md:hidden" onClick={() => setMobileOpen(false)}>
            <div className="w-[240px] h-full bg-[#111209] border-r border-white/06 shadow-2xl" onClick={e => e.stopPropagation()}>
              <SidebarContent />
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <main className="flex-1 md:ml-[240px] mt-[60px] p-[28px_32px] min-h-[calc(100vh-60px)] relative">
          {children}
        </main>
      </div>
    </VendorProtectedRoute>
  );
}
