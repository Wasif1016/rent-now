import { ShieldCheck, CreditCard, Headphones, MapPin, Zap, Users } from "lucide-react";

const BENEFITS = [
  {
    icon: ShieldCheck,
    title: "Verified agencies only",
    body: "Every vendor on RentNowPK goes through manual verification. You only see trusted businesses.",
    accent: "border-l-lime",
  },
  {
    icon: CreditCard,
    title: "No full payment online",
    body: "Pay a small advance to confirm, then settle the rest directly with the driver on the day.",
    accent: "border-l-lime",
  },
  {
    icon: Zap,
    title: "Confirm in 2 minutes",
    body: "A pre-filled WhatsApp message opens instantly. Most agencies reply and confirm within the hour.",
    accent: "border-l-lime",
  },
  {
    icon: MapPin,
    title: "100+ cities covered",
    body: "From Karachi to Gilgit, we cover every major city and hundreds of towns across all four provinces.",
    accent: "border-l-lime",
  },
  {
    icon: Users,
    title: "Any vehicle type",
    body: "Economy hatchbacks, sedans, luxury SUVs, Hiace vans, coasters — all in one marketplace.",
    accent: "border-l-lime",
  },
  {
    icon: Headphones,
    title: "Support before & after",
    body: "Our team is reachable via WhatsApp and email to resolve any issue with your booking.",
    accent: "border-l-lime",
  },
];

export function WhyChooseUs() {
  return (
    <section className="section-why bg-ink3 py-24 lg:py-32 relative overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-radial-gradient from-lime/4 to-transparent blur-[120px] pointer-events-none" />

      <div className="container max-w-[1200px] mx-auto px-6 md:px-12 relative z-[2]">
        <div className="text-center mb-16">
          <p className="eyebrow text-lime text-[11px] font-bold tracking-[0.14em] uppercase mb-3">Why RentWithUs</p>
          <h2 className="text-white text-[clamp(28px,3.5vw,44px)] font-black tracking-[-0.04em]">
            Built for <span className="text-lime">Trust & Speed.</span>
          </h2>
        </div>

        <div className="why-grid grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-4 mt-12">
          {BENEFITS.map((b, i) => (
            <div key={i} className="why-card group bg-ink p-10 rounded-[28px] border border-w03 hover:border-w10 hover:bg-ink2 transition-all duration-300">
              <div className="why-icon w-12 h-12 bg-w03 rounded-2xl flex items-center justify-center mb-6 text-lime group-hover:bg-lime/10 transition-colors">
                <b.icon className="h-5 w-5" />
              </div>
              <h3 className="why-title text-white text-[19px] font-extrabold tracking-[-0.03em] mb-2.5">{b.title}</h3>
              <p className="why-desc text-w45 text-[14px] leading-[1.7]">{b.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
