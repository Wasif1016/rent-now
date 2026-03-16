"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "@/contexts/auth-context";
import { Eye, EyeOff, AlertCircle, CheckCircle2, Zap, Car, Calendar, MessageSquare } from "lucide-react";

export default function SignUpPage() {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const { signUp } = useAuth();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!phone.match(/^03\d{9}$/) && !phone.match(/^\+923\d{9}$/)) {
      setError("Please enter a valid Pakistani phone number (+923... or 03...)");
      return;
    }
    if (password.length < 8) {
      setError("Password must be at least 8 characters");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    setLoading(true);
    try {
      const { error: err } = await signUp(email, password, {
        first_name: firstName,
        last_name: lastName,
        phone,
        role: "customer"
      });
      if (err) {
        setError((err as { message?: string }).message || "Registration failed");
        setLoading(false);
      } else {
        setSuccess(true);
      }
    } catch {
      setError("An unexpected error occurred");
      setLoading(false);
    }
  };

  if (success) return (
    <div className="min-h-screen bg-ink flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-md text-center">
        <div className="w-20 h-20 rounded-full bg-lime-dim border border-lime/30 flex items-center justify-center mx-auto mb-8 animate-in zoom-in duration-500">
          <span className="text-4xl text-lime">🎉</span>
        </div>
        <h1 className="text-[32px] font-black tracking-tight text-white mb-4">Welcome to RentNowPK!</h1>
        <p className="text-white/45 text-[15px] leading-relaxed mb-10">
          Your account has been created successfully. You can now sign in and start booking.
        </p>
        <Link href="/auth/login?message=Account created successfully! Please sign in." className="inline-block bg-lime text-ink font-black text-[15px] px-10 py-4 rounded-xl hover:bg-[#d4ff1a] transition-all shadow-[0_8px_24px_rgba(200,255,0,0.2)]">
          Go to Login →
        </Link>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[1fr_480px] bg-ink overflow-hidden pt-16 lg:pt-0">
      {/* Left Section: Branding & Perks */}
      <div className="relative hidden lg:flex flex-col justify-center p-16 overflow-hidden">
        <div className="absolute top-[-80px] left-[-80px] w-[500px] h-[500px] rounded-full bg-[radial-gradient(circle,rgba(200,255,0,0.07)_0%,transparent_70%)] pointer-events-none" />
        <div className="absolute inset-0 opacity-[0.018] pointer-events-none bg-[url('data:image/svg+xml,%3Csvg_viewBox=%220_0_256_256%22_xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter_id=%22n%22%3E%3CfeTurbulence_type=%22fractalNoise%22_baseFrequency=%22.9%22_numOctaves=%224%22_stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect_width=%22100%25%22_height=%22100%25%22_filter=%22url(%23n)%22/%3E%3C/svg%3E')] bg-[length:180px]" />

        <div className="relative z-10 max-w-xl">
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-lime-dim border border-lime/20 text-lime text-[11px] font-bold uppercase tracking-widest mb-8">
            <span className="w-1.5 h-1.5 rounded-full bg-lime animate-pulse" />
            Join RentNowPK
          </div>

          <h1 className="text-[72px] font-black leading-[0.9] tracking-[-0.05em] mb-6">
            Book smarter.<br /><span className="font-serif italic text-lime font-normal">Drive better.</span>
          </h1>

          <p className="text-[17px] text-white/45 leading-relaxed mb-10 max-w-sm">
            Create a free account and access Pakistan&apos;s most trusted car rental network instantly.
          </p>

          <div className="space-y-4">
            {[
              { icon: <Zap size={16} />, text: "Register in under 60 seconds" },
              { icon: <Car size={16} />, text: "Browse 3,200+ verified vehicles" },
              { icon: <Calendar size={16} />, text: "All bookings in one dashboard" }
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
            <h2 className="text-[28px] font-extrabold tracking-tight mb-2">Create account</h2>
            <p className="text-white/45 text-[14px]">Free — takes under a minute.</p>
          </div>

          {error && (
            <div className="mb-6 flex gap-3 p-4 bg-red-400/10 border border-red-400/20 rounded-xl">
              <AlertCircle className="h-4 w-4 text-red-400 shrink-0 mt-0.5" />
              <p className="text-[13px] text-red-400 leading-relaxed">{error}</p>
            </div>
          )}

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <label className="text-[12px] font-semibold text-white/45 ml-1">First Name <span className="text-lime">*</span></label>
                <input
                  type="text"
                  value={firstName}
                  onChange={e => setFirstName(e.target.value)}
                  placeholder="Ali"
                  required
                  className="w-full bg-ink3 border border-white/06 rounded-xl px-4 py-3 text-[14px] focus:border-lime outline-none transition-all placeholder:text-white/20"
                />
              </div>
              <div className="space-y-1.5">
                <label className="text-[12px] font-semibold text-white/45 ml-1">Last Name <span className="text-lime">*</span></label>
                <input
                  type="text"
                  value={lastName}
                  onChange={e => setLastName(e.target.value)}
                  placeholder="Hassan"
                  required
                  className="w-full bg-ink3 border border-white/06 rounded-xl px-4 py-3 text-[14px] focus:border-lime outline-none transition-all placeholder:text-white/20"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-[12px] font-semibold text-white/45 ml-1">Phone Number <span className="text-lime">*</span></label>
              <input
                type="tel"
                value={phone}
                onChange={e => setPhone(e.target.value)}
                placeholder="+92 300 0000000"
                required
                className="w-full bg-ink3 border border-white/06 rounded-xl px-4 py-3 text-[14px] focus:border-lime outline-none transition-all placeholder:text-white/20"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[12px] font-semibold text-white/45 ml-1">Email <span className="text-white/20 font-normal ml-1">optional</span></label>
              <input
                type="email"
                value={email}
                onChange={e => setEmail(e.target.value)}
                placeholder="ali@email.com"
                className="w-full bg-ink3 border border-white/06 rounded-xl px-4 py-3 text-[14px] focus:border-lime outline-none transition-all placeholder:text-white/20"
              />
            </div>

            <div className="space-y-1.5">
              <label className="text-[12px] font-semibold text-white/45 ml-1">Password <span className="text-lime">*</span></label>
              <div className="relative">
                <input
                  type={showPass ? "text" : "password"}
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  placeholder="Min 8 characters"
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

            <div className="space-y-1.5">
              <label className="text-[12px] font-semibold text-white/45 ml-1">Confirm Password <span className="text-lime">*</span></label>
              <input
                type="password"
                value={confirmPassword}
                onChange={e => setConfirmPassword(e.target.value)}
                placeholder="Repeat password"
                required
                className="w-full bg-ink3 border border-white/06 rounded-xl px-4 py-3 text-[14px] focus:border-lime outline-none transition-all placeholder:text-white/20"
              />
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-lime text-ink font-extrabold py-3.5 rounded-xl text-[15px] hover:bg-[#d4ff1a] hover:shadow-[0_8px_24px_rgba(200,255,0,0.2)] transition-all flex items-center justify-center gap-2 mt-2"
            >
              {loading ? <span className="w-5 h-5 border-2 border-ink border-t-transparent rounded-full animate-spin" /> : "Create Account →"}
            </button>
          </form>

          <div className="my-6 flex items-center gap-4 text-white/10 text-[13px]">
            <div className="h-[1px] flex-1 bg-white/06" />
            or
            <div className="h-[1px] flex-1 bg-white/06" />
          </div>

          <button className="w-full bg-ink4 border border-white/10 text-white/70 py-3 rounded-xl text-[14px] font-semibold flex items-center justify-center gap-2 hover:border-[#22c55e] hover:text-[#22c55e] transition-all">
            <MessageSquare size={16} /> Sign up with WhatsApp OTP
          </button>

          <p className="mt-8 text-center text-white/45 text-[14px]">
            Have an account? <Link href="/auth/login" className="text-lime hover:underline font-bold">Sign in →</Link>
          </p>

          <p className="mt-4 text-center text-white/20 text-[11px] leading-relaxed">
            By registering you agree to our <Link href="/terms" className="text-white/40 hover:underline">Terms</Link> & <Link href="/privacy" className="text-white/40 hover:underline">Privacy Policy</Link>.
          </p>
        </div>
      </div>
    </div>
  );
}
