import Link from "next/link";
import { KEYWORDS } from "@/lib/routes-config";
import { Phone, Mail, MapPin, ExternalLink } from "lucide-react";

// ── Data ─────────────────────────────────────────────────────────────────────

const SERVICE_KEYS = [
  "car-rental-with-driver",
  "self-drive-car-rental",
  "wedding-car-rental",
  "airport-transfer",
  "monthly-daily-car-rental",
  "luxury-economy-budget-cars",
  "bus-coaster-rental",
  "tour-travel-vehicles",
];

const CITY_LINKS = [
  { name: "Karachi", href: "/rent-a-car/karachi" },
  { name: "Lahore", href: "/rent-a-car/lahore" },
  { name: "Islamabad", href: "/rent-a-car/islamabad" },
  { name: "Rawalpindi", href: "/rent-a-car/rawalpindi" },
  { name: "Faisalabad", href: "/rent-a-car/faisalabad" },
  { name: "Multan", href: "/rent-a-car/multan" },
  { name: "Peshawar", href: "/rent-a-car/peshawar" },
  { name: "Quetta", href: "/rent-a-car/quetta" },
  { name: "Gujranwala", href: "/rent-a-car/gujranwala" },
  { name: "Bahawalpur", href: "/rent-a-car/bahawalpur" },
];

const VEHICLE_LINKS = [
  { name: "Toyota Corolla", href: "/vehicles/toyota-corolla" },
  { name: "Honda City", href: "/vehicles/honda-city" },
  { name: "Honda Civic", href: "/vehicles/honda-civic" },
  { name: "Toyota Yaris", href: "/vehicles/toyota-yaris" },
  { name: "Suzuki Alto", href: "/vehicles/suzuki-alto" },
  { name: "Toyota Hiace", href: "/vehicles/toyota-hiace" },
  { name: "Toyota Prado", href: "/vehicles/toyota-land-cruiser-prado" },
  { name: "Coasters & Buses", href: "/vehicles/bus" },
];

const TOWN_LINKS = [
  { name: "Bahria Town Lahore", href: "/rent-a-car/lahore/bahria-town" },
  { name: "DHA Lahore", href: "/rent-a-car/lahore/dha-lahore" },
  { name: "Gulberg Lahore", href: "/rent-a-car/lahore/gulberg" },
  { name: "Clifton Karachi", href: "/rent-a-car/karachi/clifton" },
  { name: "DHA Karachi", href: "/rent-a-car/karachi/dha" },
  { name: "Gulshan-e-Iqbal", href: "/rent-a-car/karachi/gulshan-e-iqbal" },
  { name: "F-7 Islamabad", href: "/rent-a-car/islamabad/f-7" },
  { name: "Bahria Town Isb", href: "/rent-a-car/islamabad/bahria-town" },
];

const LEGAL_LINKS = [
  { name: "Privacy Policy", href: "/privacy" },
  { name: "Terms & Conditions", href: "/terms" },
];

// ── Component ─────────────────────────────────────────────────────────────────

export function SeoFooter() {
  const rentalServices = SERVICE_KEYS
    .map((key) => KEYWORDS[key])
    .filter(Boolean)
    .map((k) => ({ name: k.label, href: `/${k.slug}` }));

  return (
    <footer className="footer bg-ink2 border-t border-w06 pt-24 pb-12 overflow-hidden font-sans">
      <div className="container max-w-[1200px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-12 lg:gap-8 mb-20">

          <div className="col-span-2 lg:col-span-2 max-w-[320px]">
            <Link href="/" className="logo text-white text-[22px] font-black tracking-[-0.03em] mb-6 block">
              Rent<em className="not-italic text-lime">Now</em>PK
            </Link>
            <p className="footer-about text-w45 text-[14px] leading-[1.7] mb-8">
              Pakistan&apos;s premium vehicle marketplace. Compare hundreds of verified local agencies, skip the middleman, and book any vehicle instantly via WhatsApp.
            </p>
            <div className="footer-contacts flex flex-col gap-3">
              <a href="mailto:help@rentnowpk.com" className="contact-link flex items-center gap-3 text-w70 hover:text-lime transition-colors">
                <Mail className="h-4 w-4 text-lime/50" />
                <span className="text-[13px] font-medium">help@rentnowpk.com</span>
              </a>
              <a href="tel:+923144174625" className="contact-link flex items-center gap-3 text-w70 hover:text-lime transition-colors">
                <Phone className="h-4 w-4 text-lime/50" />
                <span className="text-[13px] font-medium">+92 314 4174625</span>
              </a>
            </div>
          </div>

          <div className="footer-nav">
            <h4 className="footer-head text-white text-[12px] font-bold uppercase tracking-[0.14em] mb-6">Services</h4>
            <ul className="footer-links flex flex-col gap-3">
              {rentalServices.map(l => (
                <li key={l.href}><Link href={l.href} className="text-w45 hover:text-white transition-colors text-[13px] font-medium">{l.name}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-nav">
            <h4 className="footer-head text-white text-[12px] font-bold uppercase tracking-[0.14em] mb-6">Popular Cities</h4>
            <ul className="footer-links flex flex-col gap-3">
              {CITY_LINKS.map(l => (
                <li key={l.href}><Link href={l.href} className="text-w45 hover:text-white transition-colors text-[13px] font-medium">{l.name}</Link></li>
              ))}
            </ul>
          </div>

          <div className="footer-nav">
            <h4 className="footer-head text-white text-[12px] font-bold uppercase tracking-[0.14em] mb-6">Fleet</h4>
            <ul className="footer-links flex flex-col gap-3">
              {VEHICLE_LINKS.map(l => (
                <li key={l.href}><Link href={l.href} className="text-w45 hover:text-white transition-colors text-[13px] font-medium">{l.name}</Link></li>
              ))}
            </ul>
          </div>

        </div>

        <div className="footer-bottom pt-8 border-t border-w06 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="copyright text-w20 text-[12px] font-medium">
            © {new Date().getFullYear()} RentNowPK Platform. All rights reserved.
          </p>
          <div className="footer-legal flex gap-8">
            {LEGAL_LINKS.map(l => (
              <Link key={l.href} href={l.href} className="text-w20 hover:text-w45 transition-colors text-[12px] font-medium">{l.name}</Link>
            ))}
          </div>
          <div className="footer-social flex gap-5 items-center">
            <span className="text-w20 text-[11px] font-bold tracking-[0.1em] uppercase">Pakistan&apos;s Car Market</span>
            <Link href="/list-a-car" className="px-5 py-2 bg-w06 hover:bg-white/10 rounded-full text-white text-[11px] font-bold tracking-[0.05em] uppercase transition-all">List Vehicle</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ── Helpers ───────────────────────────────────────────────────────────────────

function FooterColHead({ children }: { children: React.ReactNode }) {
  return (
    <h3 className="text-[11px] font-bold uppercase tracking-[0.12em] text-white/30 mb-3">
      {children}
    </h3>
  );
}

function FooterLinks({ links }: { links: { name: string; href: string }[] }) {
  return (
    <ul className="space-y-2">
      {links.map(({ name, href }) => (
        <li key={href}>
          <Link
            href={href}
            className="text-[13px] text-white/55 hover:text-lime transition-colors leading-snug"
          >
            {name}
          </Link>
        </li>
      ))}
    </ul>
  );
}
