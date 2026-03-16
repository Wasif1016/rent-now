"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import {
  LayoutDashboard,
  CalendarCheck,
  Heart,
  Settings,
  LogOut,
  Menu,
  Bell,
  User,
  ChevronRight,
} from "lucide-react";
import { useAuth } from "@/contexts/auth-context";
import { cn } from "@/lib/utils";
import { NotificationBell } from "@/components/notification-bell";

const NAV_MAIN = [
  { href: "/customer/bookings", label: "My Bookings", icon: CalendarCheck },
  { href: "/customer/saved", label: "Saved Vehicles", icon: Heart },
];

const NAV_ACCOUNT = [
  { href: "/customer/profile", label: "Profile Settings", icon: User },
  { href: "/customer/notifications", label: "Notifications", icon: Bell },
];

export default function CustomerLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const { user, signOut, session, loading } = useAuth();

  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!loading && !user) {
      router.push("/auth/login?redirect=/customer/bookings");
    }
  }, [user, loading, router]);

  useEffect(() => { setMobileOpen(false); }, [pathname]);

  const handleLogout = async () => {
    await signOut();
    router.push("/");
    router.refresh();
  };

  const getUserDisplay = () => {
    if (!user?.email) return "Customer";
    return user.user_metadata?.first_name || user.email.split("@")[0];
  };

  const initials = getUserDisplay().charAt(0).toUpperCase();

  const getPageTitle = () => {
    if (pathname === "/customer/bookings") return "My Reservations";
    if (pathname === "/customer/saved") return "Saved Vehicles";
    if (pathname === "/customer/profile") return "Profile & Settings";
    if (pathname === "/customer/notifications") return "Notifications";
    return "Customer Portal";
  };

  const NavItem = ({ href, label, icon: Icon, badge }: any) => {
    const active = pathname === href || (href !== "/customer" && pathname.startsWith(href));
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
    <div className="flex flex-col h-full bg-ink2 border-r border-white/06">
      {/* Sidebar Header */}
      <div className="p-5 pb-0">
        <Link href="/" className="font-black text-[18px] tracking-tighter text-white">
          Rent<em className="text-lime not-italic">Now</em>PK
        </Link>
        <div className="text-[10px] font-bold text-white/20 uppercase tracking-[0.1em] mt-0.5 pb-5 border-b border-white/06">
          Customer Dashboard
        </div>
      </div>

      {/* Main Nav */}
      <div className="px-3 py-4 flex flex-col gap-1">
        <div className="text-[10px] font-bold text-white/20 uppercase tracking-[0.12em] px-2 mb-1.5">ACTIVITY</div>
        {NAV_MAIN.map(item => <NavItem key={item.href} {...item} />)}
      </div>

      <div className="h-px bg-white/06 mx-4 my-2" />

      {/* Account Nav */}
      <div className="px-3 py-2 flex flex-col gap-1">
        <div className="text-[10px] font-bold text-white/20 uppercase tracking-[0.12em] px-2 mb-1.5">ACCOUNT</div>
        {NAV_ACCOUNT.map(item => <NavItem key={item.href} {...item} />)}
      </div>

      {/* Sidebar Bottom */}
      <div className="mt-auto p-4">
        <div className="bg-ink3 border border-white/06 rounded-2xl p-4 shadow-xl">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-lime-dim border border-lime/20 flex items-center justify-center shrink-0 text-lime font-bold">
              {initials}
            </div>
            <div className="min-w-0">
              <div className="text-[13px] font-bold text-white truncate">{getUserDisplay()}</div>
              <div className="text-[11px] font-medium text-white/40">Customer</div>
            </div>
          </div>
          <button
            onClick={handleLogout}
            className="w-full h-10 rounded-xl bg-white/05 text-white/60 hover:text-red-400 hover:bg-red-500/10 transition-all flex items-center justify-center gap-2 text-[12px] font-bold border border-white/05"
          >
            <LogOut className="h-3.5 w-3.5" /> Sign out
          </button>
        </div>
      </div>
    </div>
  );

  if (loading || !user) {
    return (
      <div className="min-h-screen bg-ink flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-lime/30 border-t-lime rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ink flex font-sans text-white">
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

          <div className="flex items-center gap-3">
            <NotificationBell />
            
            <Link 
              href="/view-all-vehicles" 
              className="hidden sm:flex items-center gap-2 bg-lime text-ink px-[18px] py-[9px] rounded-full text-[13px] font-bold hover:bg-[#d4ff1a] transition-all shadow-lg shadow-lime/10"
            >
              Book a Car
            </Link>

            <Link 
              href="/vendor"
              className="hidden md:flex items-center gap-2 bg-white/05 border border-white/10 px-4 py-2 rounded-full text-[12px] font-bold hover:bg-white/10 transition-all text-white/70"
            >
              Switch to Vendor
            </Link>

            <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-lime-dim border border-lime/20 flex items-center justify-center shrink-0 cursor-pointer text-lime font-bold">
              {initials}
            </div>
          </div>
        </header>

        {/* Mobile sidebar drawer */}
        {mobileOpen && (
          <div className="fixed inset-0 z-50 lg:hidden overflow-hidden">
            <div className="absolute inset-0 bg-black/60 backdrop-blur-sm animate-in fade-in duration-300" onClick={() => setMobileOpen(false)} />
            <div className="absolute inset-y-0 left-0 w-[280px] bg-ink2 shadow-2xl animate-in slide-in-from-left duration-300">
              <SidebarContent />
            </div>
          </div>
        )}

        {/* Main content */}
        <main className="flex-1 p-4 lg:p-8 overflow-y-auto">
          <div className="max-w-[1200px] mx-auto">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
