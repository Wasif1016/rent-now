import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";

const PERKS = [
  "Free to list your vehicles",
  "Customers find you via Google searches",
  "WhatsApp bookings — no app required",
  "8% platform fee only on confirmed bookings",
];

export function ListYourCar() {
  return (
    <section className="section-vendor bg-ink2 py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-radial-gradient from-lime/5 to-transparent blur-[120px] pointer-events-none" />

      <div className="container max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">

          <div className="lg:w-1/2">
            <p className="eyebrow text-lime text-[11px] font-bold tracking-[0.14em] uppercase mb-3">For Fleet Owners</p>
            <h2 className="text-white text-[clamp(28px,3.5vw,44px)] font-black tracking-[-0.04em] leading-[1.1] mb-6">
              Grow your rental <span className="text-lime">for free.</span>
            </h2>
            <p className="text-w45 text-[16px] leading-[1.7] mb-8 max-w-[480px]">
              Join Pakistan&apos;s largest marketplace. List your verified fleet, get leads directly on WhatsApp, and grow your agency with zero upfront cost using our performance-based model.
            </p>

            <div className="flex flex-col gap-4 mb-10">
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-lime/10 border border-lime/25 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="h-3 w-3 text-lime" />
                </div>
                <span className="text-w70 text-[14px]">Free vehicle listings, no monthly fees</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-lime/10 border border-lime/25 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="h-3 w-3 text-lime" />
                </div>
                <span className="text-w70 text-[14px]">Professional listing pages optimized for Google</span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-5 h-5 rounded-full bg-lime/10 border border-lime/25 flex items-center justify-center shrink-0">
                  <CheckCircle2 className="h-3 w-3 text-lime" />
                </div>
                <span className="text-w70 text-[14px]">Direct customer booking via WhatsApp</span>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <Link
                href="/list-a-car"
                className="px-8 py-4 bg-lime text-ink rounded-full text-[15px] font-bold hover:bg-[#d4ff1a] hover:shadow-[0_10px_30px_var(--color-lime-glow)] hover:-translate-y-0.5 transition-all"
              >
                Start Listing Now
              </Link>
              <Link
                href="/auth/login"
                className="px-8 py-4 bg-transparent text-w70 border border-w20 rounded-full text-[15px] font-semibold hover:border-w45 hover:text-white transition-all"
              >
                Sign In to Dashboard
              </Link>
            </div>
          </div>

          <div className="lg:w-1/2 grid grid-cols-2 gap-3 sm:gap-4 md:gap-5 w-full">
            <div className="stat-card bg-ink border border-w03 p-8 lg:p-10 rounded-[32px] hover:border-w10 transition-all group">
              <div className="text-lime text-[44px] font-black tracking-[-0.05em] leading-none mb-2">100%</div>
              <div className="text-white text-[15px] font-extrabold mb-1">Free Listing</div>
              <p className="text-w20 text-[12px] group-hover:text-w45 transition-colors">No setup or sub fees</p>
            </div>
            <div className="stat-card bg-ink border border-w03 p-8 lg:p-10 rounded-[32px] hover:border-w10 transition-all group">
              <div className="text-lime text-[44px] font-black tracking-[-0.05em] leading-none mb-2">8%</div>
              <div className="text-white text-[15px] font-extrabold mb-1">Small Fee</div>
              <p className="text-w20 text-[12px] group-hover:text-w45 transition-colors">Only on confirmed wins</p>
            </div>
            <div className="stat-card bg-ink border border-w03 p-8 lg:p-10 rounded-[32px] hover:border-w10 transition-all group">
              <div className="text-lime text-[44px] font-black tracking-[-0.05em] leading-none mb-2">24h</div>
              <div className="text-white text-[15px] font-extrabold mb-1">Approval</div>
              <p className="text-w20 text-[12px] group-hover:text-w45 transition-colors">Quick manual review</p>
            </div>
            <div className="stat-card bg-ink border border-w03 p-8 lg:p-10 rounded-[32px] hover:border-w10 transition-all group">
              <div className="text-lime text-[44px] font-black tracking-[-0.05em] leading-none mb-2">10k+</div>
              <div className="text-white text-[15px] font-extrabold mb-1">Monthly Leads</div>
              <p className="text-w20 text-[12px] group-hover:text-w45 transition-colors">Delivered via WhatsApp</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
