import { MapPin, Car, MessageSquare } from "lucide-react";

const STEPS = [
  {
    num: "01",
    icon: MapPin,
    title: "Search Near You",
    body: "Find vehicles in your city and specific town. Hyper-local search covers all major Pakistani hubs — Karachi, Lahore, Islamabad and 100+ more.",
    tag: "SEARCH PAKISTAN",
  },
  {
    num: "02",
    icon: Car,
    title: "Pick Your Fit",
    body: "Browse verified listings and choose the vehicle that fits your group and budget — from economy hatchbacks to luxury SUVs and Hiace coasters.",
    tag: "VERIFIED FLEET",
  },
  {
    num: "03",
    icon: MessageSquare,
    title: "Book via WhatsApp",
    body: "Tap Book Now, a pre-filled WhatsApp message opens. The agency confirms availability and you pay a small advance to lock in your booking.",
    tag: "INSTANT CONFIRM",
  },
];

export function HowItWorks() {
  return (
    <section className="section bg-ink2 border-y border-w06 py-24 lg:py-32">
      <div className="container max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="text-center mb-12">
          <p className="eyebrow text-lime text-[11px] font-bold tracking-[0.14em] uppercase mb-3">Simple Process</p>
          <h2 className="text-white text-[clamp(28px,3.5vw,44px)] font-black tracking-[-0.04em]">
            Book in <span className="text-lime">3 Steps</span>
          </h2>
        </div>

        <div className="hiw-grid grid grid-cols-1 md:grid-cols-3 gap-px bg-w06 rounded-[28px] overflow-hidden mt-12">
          <div className="hiw-cell bg-ink2 p-11 lg:p-12 relative group hover:bg-ink3 transition-colors duration-200">
            <div className="hiw-n font-sans text-white/3 text-[80px] font-black tracking-[-0.05em] absolute top-3 right-4 leading-none select-none">01</div>
            <div className="hiw-icon text-[36px] mb-4.5">🔍</div>
            <h3 className="hiw-title text-white text-[20px] font-extrabold tracking-[-0.03em] mb-2.5">Search & Compare</h3>
            <p className="hiw-desc text-w45 text-[14px] leading-[1.7]">
              Filter by city, type, brand, or model. See real photos, specs, and clear pricing — daily and monthly — before contacting anyone.
            </p>
          </div>

          <div className="hiw-cell bg-ink2 p-11 lg:p-12 relative group hover:bg-ink3 transition-colors duration-200">
            <div className="hiw-n font-sans text-white/3 text-[80px] font-black tracking-[-0.05em] absolute top-3 right-4 leading-none select-none">02</div>
            <div className="hiw-icon text-[36px] mb-4.5">💬</div>
            <h3 className="hiw-title text-white text-[20px] font-extrabold tracking-[-0.03em] mb-2.5">Book via WhatsApp</h3>
            <p className="hiw-desc text-w45 text-[14px] leading-[1.7]">
              Tap Book via WhatsApp — a pre-filled message opens with vehicle name, city, dates, and price. Agency confirms within 2 hours.
            </p>
          </div>

          <div className="hiw-cell bg-ink2 p-11 lg:p-12 relative group hover:bg-ink3 transition-colors duration-200">
            <div className="hiw-n font-sans text-white/3 text-[80px] font-black tracking-[-0.05em] absolute top-3 right-4 leading-none select-none">03</div>
            <div className="hiw-icon text-[36px] mb-4.5">🚗</div>
            <h3 className="hiw-title text-white text-[20px] font-extrabold tracking-[-0.03em] mb-2.5">Pick Up & Go</h3>
            <p className="hiw-desc text-w45 text-[14px] leading-[1.7]">
              Vehicle arrives ready. Fuel is your responsibility — no hidden add-ons in the listed price. Just clean, professional service.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
