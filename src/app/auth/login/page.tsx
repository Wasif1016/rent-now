"use client";

import { Suspense, useState, useEffect } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/contexts/auth-context";
import { createClient } from "@/lib/supabase/client";
import { Eye, EyeOff, AlertCircle, CheckCircle2, MessageSquare, ShieldCheck, Heart, LayoutDashboard } from "lucide-react";
import { cn } from "@/lib/utils";

function LoginPageInner() {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const { signIn } = useAuth();
  const router = useRouter();
  const searchParams = useSearchParams();

  useEffect(() => {
    const errorParam = searchParams.get("error");
    const messageParam = searchParams.get("message");
    if (errorParam) setError(errorParam);
    if (messageParam) setMessage(messageParam);
  }, [searchParams]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setLoading(true);
    const { error } = await signIn(identifier, password);
    if (error) {
      setError(error.message);
      setLoading(false);
    } else {
      const supabase = createClient();
      const { data: { session } } = await supabase.auth.getSession();
      if (session?.user) {
        const role = session.user.user_metadata?.role;
        const redirect = searchParams.get("redirect");
        if (redirect) router.push(redirect);
        else if (role === "admin") router.push("/admin");
        else if (role === "vendor") router.push("/vendor");
        else router.push("/customer/bookings"); // Default for customers
      } else {
        router.push("/");
      }
      router.refresh();
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[1fr_480px] bg-ink overflow-hidden pt-16 lg:pt-0">
      {/* Left Section: Branding & Perks (Hidden on mobile) */}
      <div className="relative hidden lg:flex flex-col justify-center p-16 overflow-hidden">
        {/* Visual Effects */}
        <div className="absolute top-[-80px] left-[-80px] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(200,255,0,0.07)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.018] pointer-events-none bg-[url('data:image/svg+xml,%3Csvg_viewBox=%220_0_256_256%22_xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter_id=%22n%22%3E%3CfeTurbulence_type=%22fractalNoise%22_baseFrequency=%22.9%22_numOctaves=%224%22_stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect_width=%22100%25%22_height=%22100%25%22_filter=%22url(%23n)%22/%3E%3C/svg%3E')] bg-[length:180px]" />

        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-lime-dim border border-lime/20 text-lime text-[11px] font-bold uppercase tracking-widest mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
            Customer Portal
          </div>

          <h1 className="text-[72px] font-black leading-[0.9] tracking-[-0.05em] mb-6">
            Your next ride<br />is one <span className="font-serif italic text-lime font-normal">tap</span> away.
          </h1>

          <p className="text-[17px] text-white/45 leading-relaxed mb-10 max-w-sm">
            Track bookings, save favourite vehicles and request rentals across 300+ cities in Pakistan.
          </p>

          <div className="space-y-4">
            {[
              { icon: <LayoutDashboard size={16} />, text: "Track all bookings in one place" },
              { icon: <Heart size={16} />, text: "Save vehicles you love for later" },
              { icon: <MessageSquare size={16} />, text: "One-tap WhatsApp booking with pre-filled details" },
              { icon: <ShieldCheck size={16} />, text: "Your number only shared after agency confirms" }
            ].map((perk, i) => (
              <div key={i} className="flex items-center gap-4 text-[14px] text-white/70">
                <div className="w-8 h-8 rounded-lg bg-lime-dim border border-lime/20 flex items-center justify-center text-lime">
                  {perk.icon}
                </div>
                {perk.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right Section: Form */}
      <div className="bg-ink2 border-l border-white/06 flex items-center justify-center p-8 lg:p-16">
        <div className="w-full max-w-sm">
          <div className="lg:hidden mb-12 flex justify-center">
            <Link href="/" className="text-2xl font-black tracking-tight text-white">
              Rent<span className="text-lime">Now</span>PK
            </Link>
          </div>

          <div className="mb-8">
            <h2 className="text-[28px] font-extrabold tracking-tight mb-2">Sign in</h2>
            <p className="text-white/45 text-[14px]">Welcome back — let&apos;s find your next car.</p>
          </div>

          {error && (
            <div className="mb-6 flex gap-3 p-4 bg-red-400/10 border border-red-400/20 rounded-xl">
              <AlertCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
              <p className="text-[13px] text-red-400 leading-relaxed">{error}</p>
            </div>
          )}

          {message && (
            <div className="mb-6 flex gap-3 p-4 bg-lime/10 border border-lime/20 rounded-xl">
              <CheckCircle2 className="h-4 w-4 text-lime shrink-0 mt-0.5" />
              <p className="text-[13px] text-lime leading-relaxed">{message}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
              <label className="text-[12px] font-semibold text-white/45 ml-1">Phone or Email <span className="text-lime">*</span></label>
              <input
                type="text"
                value={identifier}
                onChange={e => setIdentifier(e.target.value)}
                placeholder="+92 300 0000000"
                required
                className="w-full bg-ink3 border border-white/06 rounded-xl px-4 py-3 text-[14px] focus:border-lime outline-none transition-all placeholder:text-white/20"
              />
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-center ml-1">
                <label className="text-[12px] font-semibold text-white/45">Password <span className="text-lime">*</span></label>
                <Link href="/auth/forgot-password" className="text-[12px] text-lime hover:underline">Forgot password?</Link>
              </div>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="••••••••"
                  required
                  className="w-full bg-ink3 border border-white/06 rounded-xl px-4 py-3 text-[14px] focus:border-lime outline-none transition-all placeholder:text-white/20 pr-12"
                />
                <button
                  type="button"
                  onClick={() => setShowPass(!showPass)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/20 hover:text-white"
                >
                  {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-lime text-ink font-extrabold py-3.5 rounded-xl text-[15px] hover:bg-[#d4ff1a] hover:shadow-[0_8px_24px_rgba(200,255,0,0.2)] transition-all flex items-center justify-center gap-2 mt-2"
            >
              {loading ? <span className="w-5 h-5 border-2 border-ink border-t-transparent rounded-full animate-spin" /> : "Sign In →"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-4 text-white/10 text-[13px]">
            <div className="h-[1px] flex-1 bg-white/06" />
            or continue with
            <div className="h-[1px] flex-1 bg-white/06" />
          </div>

          <button className="w-full bg-ink4 border border-white/10 text-white/70 py-3 rounded-xl text-[14px] font-semibold flex items-center justify-center gap-2 hover:border-[#22c55e] hover:text-[#22c55e] transition-all">
            <MessageSquare size={16} /> WhatsApp OTP
          </button>

          <p className="mt-8 text-center text-white/45 text-[14px]">
            New here? <Link href="/auth/signup" className="text-lime hover:underline font-bold">Create account →</Link>
          </p>

          <p className="mt-4 text-center text-white/20 text-[11px] leading-relaxed">
            By signing in you agree to our <Link href="/terms" className="text-white/40 hover:underline">Terms</Link> & <Link href="/privacy" className="text-white/40 hover:underline">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-ink flex items-center justify-center"><div className="w-8 h-8 border-2 border-lime/30 border-t-lime rounded-full animate-spin" /></div>}>
      <LoginPageInner />
    </Suspense>
  );
}
