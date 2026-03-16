"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import Image from "next/image";
import { useAuth } from "@/contexts/auth-context";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { LogOut, Settings, Menu, X, ChevronRight, Car } from "lucide-react";
import { cn } from "@/lib/utils";

const NAV_LINKS = [
  { href: "/view-all-vehicles", label: "Browse" },
  { href: "/routes", label: "Routes" },
  { href: "/cities", label: "Cities" },
  { href: "/list-a-car", label: "List a Car" },
  { href: "/how-it-works", label: "How It Works" },
];

const VENDOR_NAV_LINKS = [
  { href: "/vendor/messages", label: "Messages" },
];

export function MainHeader() {
  const { user, loading, signOut, session } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  const [vendorLogo, setVendorLogo] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  // Hide header entirely inside dashboards (they have their own sidebar nav)
  const isDashboard =
    pathname.startsWith("/vendor") || pathname.startsWith("/admin") || pathname.startsWith("/customer");

  // Scroll listener — add a subtle backdrop blur once user scrolls
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => setMobileOpen(false), [pathname]);

  // Fetch vendor logo when logged in
  useEffect(() => {
    if (loading || !user || !session) return;
    (async () => {
      try {
        const res = await fetch("/api/vendor/profile", {
          headers: session.access_token
            ? { Authorization: `Bearer ${session.access_token}` }
            : {},
        });
        if (res.ok) {
          const data = await res.json();
          if (data.logo) setVendorLogo(data.logo);
        }
      } catch {
        // swallow
      }
    })();
  }, [user, session, loading]);

  const handleSignOut = async () => {
    await signOut();
    router.push("/");
    router.refresh();
  };

  if (isDashboard) return null;

  const navLinks = user?.user_metadata.role === 'vendor' ? [...NAV_LINKS, ...VENDOR_NAV_LINKS] : NAV_LINKS;

  return (
    <>
      {/* ── Main Bar ─────────────────────────────────── */}
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-[999] transition-all duration-300 h-[64px] flex items-center justify-between px-6 md:px-12 font-sans",
          scrolled || mobileOpen
            ? "bg-ink/88 backdrop-blur-xl border-b border-w06 saturate-[2]"
            : "bg-transparent"
        )}
      >
        <div className="max-w-[1200px] mx-auto w-full flex items-center justify-between">
          {/* Logo */}
          <Link
            href="/"
            className="logo text-white text-[20px] font-black tracking-[-0.03em] cursor-pointer"
            aria-label="RentNowPK — home"
          >
            Rent<em className="not-italic text-lime">Now</em>PK
          </Link>

          {/* Desktop nav links */}
          <nav className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-[14px] font-medium text-w45 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Right-side actions */}
          <div className="flex items-center gap-2.5">
            {loading ? (
              <div className="h-8 w-24 bg-white/06 animate-pulse rounded-full" />
            ) : user ? (
              /* User dropdown for logged in */
              <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-white/05 border border-white/10 hover:border-white/20 transition-all outline-none">
                  <div className="w-6 h-6 rounded-full bg-lime text-ink flex items-center justify-center text-[11px] font-black">
                    {user.email?.[0].toUpperCase()}
                  </div>
                  <span className="text-[13px] font-bold text-w70 hidden sm:inline-block">
                    {user.user_metadata?.first_name || user.email?.split("@")[0]}
                  </span>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-[200px] bg-ink3 border-white/10 text-white rounded-[16px] shadow-2xl p-1.5">
                  <DropdownMenuLabel className="text-[11px] font-bold text-white/30 uppercase tracking-widest px-3 py-2">
                    Manage Account
                  </DropdownMenuLabel>
                  <DropdownMenuItem className="focus:bg-white/05 rounded-xl cursor-pointer py-2 px-3">
                    <Link href="/customer/bookings" className="flex items-center gap-2.5 w-full">
                      <div className="w-8 h-8 rounded-lg bg-blue-500/10 flex items-center justify-center">
                        <Car className="h-4 w-4 text-blue-500" />
                      </div>
                      <div>
                        <div className="text-[13px] font-bold">Customer Mode</div>
                        <div className="text-[10px] text-white/40">Book & Manage</div>
                      </div>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="focus:bg-white/05 rounded-xl cursor-pointer py-2 px-3">
                    <Link href="/vendor" className="flex items-center gap-2.5 w-full">
                      <div className="w-8 h-8 rounded-lg bg-lime/10 flex items-center justify-center">
                        <Settings className="h-4 w-4 text-lime" />
                      </div>
                      <div>
                        <div className="text-[13px] font-bold">Vendor Mode</div>
                        <div className="text-[10px] text-white/40">List & Earn</div>
                      </div>
                    </Link>
                  </DropdownMenuItem>
                  <DropdownMenuSeparator className="bg-white/06 my-1.5" />
                  <DropdownMenuItem 
                    onClick={handleSignOut}
                    className="focus:bg-red-500/10 focus:text-red-400 rounded-xl cursor-pointer py-2 px-3 text-white/60"
                  >
                    <div className="flex items-center gap-2.5 w-full">
                      <div className="w-8 h-8 rounded-lg bg-red-500/10 flex items-center justify-center">
                        <LogOut className="h-4 w-4" />
                      </div>
                      <span className="text-[13px] font-bold">Sign Out</span>
                    </div>
                  </DropdownMenuItem>
                </DropdownMenuContent>
              </DropdownMenu>
            ) : (
              <>
                <Link
                  href="/auth/login"
                  className="btn-ghost-sm px-4.5 py-2 border border-w20 text-w70 rounded-full text-[13px] font-medium hover:border-w45 hover:text-white transition-all"
                >
                  Sign In
                </Link>

                <Link
                  href="/list-a-car"
                  className="btn-lime-sm bg-lime text-ink px-5 py-2 rounded-full text-[13px] font-bold hover:bg-[#d4ff1a] hover:shadow-[0_6px_20px_var(--color-lime-glow)] hover:-translate-y-0.5 transition-all"
                >
                  List a Vehicle
                </Link>
              </>
            )}

            {/* Mobile hamburger */}
            <button
              onClick={() => setMobileOpen((o) => !o)}
              className="md:hidden flex items-center justify-center w-9 h-9 rounded-md
                         text-white/70 hover:text-white hover:bg-white/08 transition-colors"
              aria-label="Toggle menu"
              aria-expanded={mobileOpen}
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* ── Mobile Drawer ──────────────────────────────── */}
      {/* Backdrop */}
      <div
        className={cn(
          "fixed inset-0 z-40 bg-ink/80 backdrop-blur-sm transition-opacity duration-300 md:hidden",
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        )}
        onClick={() => setMobileOpen(false)}
        aria-hidden
      />

      {/* Drawer panel */}
      <div
        className={cn(
          "fixed top-0 right-0 bottom-0 z-50 w-[280px] bg-ink2 border-l border-white/06",
          "flex flex-col transition-transform duration-300 ease-[cubic-bezier(.32,.72,0,1)] md:hidden",
          mobileOpen ? "translate-x-0" : "translate-x-full"
        )}
      >
        {/* Drawer header */}
        <div className="flex items-center justify-between h-[60px] px-5 border-b border-white/06 shrink-0">
          <span className="text-[17px] font-black tracking-[-0.04em] text-white">
            Rent<span className="text-lime">Now</span>PK
          </span>
          <button
            onClick={() => setMobileOpen(false)}
            className="flex items-center justify-center w-8 h-8 rounded-md text-white/60
                       hover:text-white hover:bg-white/06 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Drawer nav */}
        <nav className="flex-1 overflow-y-auto py-4 px-3">
          {navLinks.map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className={cn(
                "flex items-center justify-between px-3 py-3.5 rounded-lg mb-1 text-sm font-medium transition-colors",
                pathname === href
                  ? "bg-lime/10 text-lime"
                  : "text-white/70 hover:text-white hover:bg-white/06"
              )}
            >
              {label}
              <ChevronRight className="h-4 w-4 opacity-40" />
            </Link>
          ))}

          <div className="h-px bg-white/06 my-3" />

          {user ? (
            <>
              <Link
                href="/vendor"
                className="flex items-center justify-between px-3 py-3.5 rounded-lg mb-1
                           text-sm font-medium text-white/70 hover:text-white hover:bg-white/06 transition-colors"
              >
                Dashboard
                <ChevronRight className="h-4 w-4 opacity-40" />
              </Link>
              <button
                onClick={() => { handleSignOut(); setMobileOpen(false); }}
                className="flex items-center gap-2 w-full text-left px-3 py-3.5 rounded-lg
                           text-sm font-medium text-red-400 hover:bg-red-400/10 transition-colors"
              >
                <LogOut className="h-4 w-4" />
                Sign Out
              </button>
            </>
          ) : (
            <Link
              href="/auth/login"
              className="flex items-center justify-between px-3 py-3.5 rounded-lg mb-1
                         text-sm font-medium text-white/70 hover:text-white hover:bg-white/06 transition-colors"
            >
              Login
              <ChevronRight className="h-4 w-4 opacity-40" />
            </Link>
          )}
        </nav>

        {/* Drawer footer CTA */}
        <div className="p-4 border-t border-white/06 shrink-0">
          <Link
            href="/list-a-car"
            className="flex items-center justify-center gap-2 w-full bg-lime text-ink
                       text-sm font-black py-3 rounded-full hover:bg-lime/90 transition-colors"
          >
            <Car className="h-4 w-4" />
            List Your Car
          </Link>
          <p className="text-center text-white/25 text-xs mt-3">
            Free to list · Get bookings via WhatsApp
          </p>
        </div>
      </div>

      {/* Spacer so page content clears the fixed header */}
      <div className="h-[60px]" aria-hidden />
    </>
  );
}
